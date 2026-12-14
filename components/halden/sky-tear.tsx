"use client"

import { useEffect, useImperativeHandle, useRef, type Ref } from "react"

/*
 * The sky as a sheet of printed paper. One fragment shader composites the
 * paper (sky photo), what lies under it (the painting, or the night sky) and,
 * in the hero, a painted hand resting on the torn edge. Work is in
 * aspect-corrected units: origin at the centre, height spans 1.
 */

const MAX_TEARS = 18

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`

const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform sampler2D uPaper;
uniform sampler2D uUnder;
uniform sampler2D uHand;
uniform sampler2D uField;
uniform float uFieldAR;
uniform float uPaperAR;
uniform float uUnderAR;
uniform float uMode;        // 0 hero, 1 night band
uniform float uOpen;        // base hole opening, may overshoot past 1
uniform float uSplit;       // night band: 0 closed, 1 torn to its line
uniform vec2 uMouse;        // pointer in aspect units
uniform float uMouseOn;     // live cursor tear radius
uniform vec2 uParallax;     // smoothed pointer, -1..1
uniform vec3 uTears[${MAX_TEARS}];

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int k = 0; k < 4; k++) { v += a * noise(p); p = p * 2.03 + 11.7; a *= 0.5; }
  return v;
}
float smax(float a, float b, float k){
  float h = clamp(0.5 + 0.5 * (a - b) / k, 0.0, 1.0);
  return mix(b, a, h) + k * h * (1.0 - h);
}
vec2 cover(vec2 uv, float imgAR, float zoom){
  float sAR = uRes.x / uRes.y;
  vec2 s = sAR > imgAR ? vec2(1.0, imgAR / sAR) : vec2(sAR / imgAR, 1.0);
  return (uv - 0.5) * s / zoom + 0.5;
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float aspect = uRes.x / uRes.y;
  // wide screens: the figure sits right of centre, clear of the glass pitch on the left
  float shift = uMode < 0.5 ? 0.3 * clamp((aspect - 1.45) / 0.55, 0.0, 1.0) : 0.0;
  vec2 hc = vec2(shift, -0.03);
  // narrow screens get a smaller hole so it clears the nav
  float hs = aspect < 1.0 ? aspect * 0.8 : min(1.0, aspect / 1.7);

  // hole field: positive where the paper is torn away
  float f = -1.0;
  if (uMode < 0.5) {
    if (uOpen > 0.002) {
      vec2 q = p - hc;
      float r = (0.3 * uOpen + (fbm(q * 2.6 + 3.1) - 0.5) * 0.14 * min(uOpen, 1.0)) * hs;
      f = r - length(vec2(q.x / 1.3, q.y));
    }
  } else {
    float line = (0.6 - 0.5) * aspect + p.y * 0.12 + (fbm(vec2(p.y * 2.2, 4.0)) - 0.5) * 0.34;
    line = mix(aspect * 0.5 + 0.45, line, uSplit);
    f = (p.x - line) * 1.0;
  }
  for (int i = 0; i < ${MAX_TEARS}; i++) {
    vec3 t = uTears[i];
    if (t.z > 0.001) f = smax(f, t.z - length(p - t.xy), 0.045);
  }
  if (uMouseOn > 0.001) f = smax(f, uMouseOn - length(p - uMouse), 0.045);
  f += (noise(p * 13.0) - 0.5) * 0.10 + (noise(p * 42.0 + 7.0) - 0.5) * 0.044 + (noise(p * 120.0 + 3.0) - 0.5) * 0.012;

  // the paper: sky, drifting slowly, warped by a slow flow, nudged by the pointer
  vec2 drift = vec2(sin(uTime * 6.2831 / 120.0) * 0.012, 0.0);
  vec2 flow = (vec2(noise(p * 1.6 + uTime * 0.03), noise(p * 1.6 - uTime * 0.03 + 9.0)) - 0.5) * 0.012;
  vec3 sky = texture2D(uPaper, cover(uv + drift + flow + uParallax * 0.006, uPaperAR, 1.06)).rgb;
  vec3 under;
  if (uMode < 0.5) {
    // hero: the whole painting is framed by the hole, mirrored past its edges
    float ph = 0.74 * hs;
    vec2 pu = (p - hc - uParallax * 0.01) / vec2(ph * uUnderAR, ph) + 0.5;
    vec3 art = texture2D(uUnder, clamp(pu, 0.0, 1.0)).rgb;
    // past the canvas: painted sky with gold rays fanning out from the halo
    vec2 v = (p - hc - uParallax * 0.006) / 1.05;
    vec2 fu = vec2(v.x / uFieldAR + 0.5, abs(v.y) + 0.03);
    fu.x = 1.0 - abs(1.0 - mod(fu.x, 2.0));
    vec3 field = texture2D(uField, clamp(fu, 0.0, 1.0)).rgb;
    vec2 e = min(pu, 1.0 - pu);
    float inside = smoothstep(0.0, 0.05, min(e.x * uUnderAR, e.y));
    under = mix(field, art, inside);
  } else {
    under = texture2D(uUnder, cover(uv - uParallax * 0.016, uUnderAR, 1.10)).rgb;
  }

  float coreW = mix(0.007, 0.023, noise(p * 9.0 + 2.0));
  vec3 col;
  if (f > 0.0) {
    // the opening: the paper casts its shadow into the hole
    col = under * mix(0.6, 1.0, smoothstep(0.0, 0.05, f));
  } else if (f > -coreW) {
    // torn white core with fibres, a little darker right at the hole
    float fib = noise(p * vec2(260.0, 90.0)) * 0.05 + noise(p * 520.0) * 0.03;
    col = vec3(0.984, 0.980, 0.965) - fib;
    col *= mix(0.9, 1.0, smoothstep(0.0, coreW * 0.6, -f));
  } else {
    float d = -f - coreW;
    float lip = 1.0 - 0.13 * (1.0 - smoothstep(0.0, 0.05, d));
    float glint = (1.0 - smoothstep(0.0, 0.004, d)) * 0.08;
    col = sky * lip + glint;
  }

  // the hand, drawn last: knuckles in the hole, fingers over the torn edge
  if (uMode < 0.5) {
    float handIn = smoothstep(0.5, 0.95, uOpen);
    vec2 hp = hc + vec2(0.045, -0.165 + 0.05 * (1.0 - handIn));
    vec2 huv = (p - hp) / 0.5 + 0.5;
    float wrist = 1.0 - smoothstep(0.55, 0.92, (huv.x + huv.y) * 0.5);
    if (f <= 0.0) {
      vec2 suv = huv - vec2(0.03, -0.05);
      if (suv.x > 0.0 && suv.x < 1.0 && suv.y > 0.0 && suv.y < 1.0) {
        float sa = texture2D(uHand, suv).a * wrist * handIn;
        col *= 1.0 - 0.42 * sa;
      }
    }
    if (huv.x > 0.0 && huv.x < 1.0 && huv.y > 0.0 && huv.y < 1.0) {
      vec4 h = texture2D(uHand, huv);
      float a = h.a * wrist * handIn;
      vec3 lit = h.rgb * (f > 0.0 ? 0.62 : 1.0);
      col = mix(col, lit, a);
    }
  }

  col += (hash(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}`

export type SkyTearHandle = {
  /** extra opening driven from outside (scroll), added to the load animation */
  setScrollOpen: (v: number) => void
  /** night band: how far the paper is torn to its line, 0..1 */
  setSplit: (v: number) => void
}

type Tear = { x: number; y: number; r: number; born: number; life: number }

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = "anonymous"
    img.decoding = "async"
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

export function SkyTear({
  mode,
  paper,
  under,
  hand,
  field,
  tearLife = 2.8,
  className,
  onFirstMove,
  handle,
}: {
  mode: "hero" | "night"
  paper: string
  under: string
  hand?: string
  /** hero: what shows through tears that land past the painting */
  field?: string
  tearLife?: number
  className?: string
  onFirstMove?: () => void
  handle?: Ref<SkyTearHandle>
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const scrollOpen = useRef(0)
  const split = useRef(mode === "night" ? 0 : 1)
  const firstMove = useRef(onFirstMove)
  firstMove.current = onFirstMove

  useImperativeHandle(handle, () => ({
    setScrollOpen: (v) => {
      scrollOpen.current = v
    },
    setSplit: (v) => {
      split.current = v
    },
  }))

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const host = canvas.parentElement as HTMLElement
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      premultipliedAlpha: false,
    })
    if (!gl) return // the host keeps its plain sky photo

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }
    const prog = gl.createProgram()!
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    )
    const loc = gl.getAttribLocation(prog, "a")
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const U = (n: string) => gl.getUniformLocation(prog, n)
    const u = {
      res: U("uRes"),
      time: U("uTime"),
      paperAR: U("uPaperAR"),
      underAR: U("uUnderAR"),
      mode: U("uMode"),
      open: U("uOpen"),
      split: U("uSplit"),
      mouse: U("uMouse"),
      mouseOn: U("uMouseOn"),
      parallax: U("uParallax"),
      tears: U("uTears[0]"),
    }
    gl.uniform1i(U("uPaper"), 0)
    gl.uniform1i(U("uUnder"), 1)
    gl.uniform1i(U("uHand"), 2)
    gl.uniform1i(U("uField"), 3)
    gl.uniform1f(u.mode, mode === "hero" ? 0 : 1)

    const texture = (unit: number, img: HTMLImageElement | null) => {
      const t = gl.createTexture()
      gl.activeTexture(gl.TEXTURE0 + unit)
      gl.bindTexture(gl.TEXTURE_2D, t)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      if (img)
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img)
      else
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          1,
          1,
          0,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          new Uint8Array(4)
        )
    }

    let disposed = false
    let ready = false
    let raf = 0
    let visible = true
    let readyAt = 0
    const start = performance.now()
    const tears: Tear[] = []
    const tearData = new Float32Array(MAX_TEARS * 3)
    const mouse = { x: 0, y: 0, on: false, lastX: 0, lastY: 0, moved: false }
    const par = { x: 0, y: 0, tx: 0, ty: 0 }
    let w = 0
    let h = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const W = Math.max(1, Math.round(host.clientWidth * dpr))
      const H = Math.max(1, Math.round(host.clientHeight * dpr))
      if (W === w && H === h) return
      w = W
      h = H
      canvas.width = W
      canvas.height = H
      gl.viewport(0, 0, W, H)
      gl.uniform2f(u.res, W, H)
    }

    const toAspect = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      return { x: (nx - 0.5) * (r.width / r.height), y: 0.5 - ny, nx, ny }
    }

    const addTear = (x: number, y: number, r: number, life: number) => {
      if (tears.length >= MAX_TEARS) tears.shift()
      tears.push({ x, y, r, born: performance.now(), life })
    }

    const onMove = (e: PointerEvent) => {
      if (reduce) return
      const p = toAspect(e)
      mouse.x = p.x
      mouse.y = p.y
      mouse.on = true
      par.tx = (p.nx - 0.5) * 2
      par.ty = (0.5 - p.ny) * 2
      if (!mouse.moved) {
        mouse.moved = true
        mouse.lastX = p.x
        mouse.lastY = p.y
        firstMove.current?.()
      }
      if (Math.hypot(p.x - mouse.lastX, p.y - mouse.lastY) > 0.055) {
        addTear(p.x, p.y, 0.085 + Math.random() * 0.03, tearLife)
        mouse.lastX = p.x
        mouse.lastY = p.y
      }
    }
    const onLeave = () => {
      mouse.on = false
    }
    const onDown = (e: PointerEvent) => {
      if (reduce) return
      const p = toAspect(e)
      addTear(p.x, p.y, 0.17, mode === "hero" ? 4.2 : tearLife + 0.6)
    }
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    host.addEventListener("pointerdown", onDown)

    const openAt = (now: number) => {
      if (mode !== "hero") return 0
      if (reduce) return 1
      if (!ready) return 0
      const t = (now - readyAt - 350) / 1500
      if (t <= 0) return 0
      if (t >= 1) return 1
      // quartic ease-out with a slight overshoot
      const e = 1 - Math.pow(1 - t, 4)
      return e + Math.sin(t * Math.PI) * 0.06
    }

    const frame = () => {
      raf = 0
      if (disposed) return
      const now = performance.now()
      resize()
      par.x += (par.tx - par.x) * 0.06
      par.y += (par.ty - par.y) * 0.06

      let n = 0
      for (let i = tears.length - 1; i >= 0; i--) {
        if ((now - tears[i].born) / 1000 > tears[i].life) tears.splice(i, 1)
      }
      tearData.fill(0)
      for (const t of tears) {
        const a = (now - t.born) / 1000 / t.life
        const grow = Math.min(1, a / 0.07)
        const s = Math.min(1, Math.max(0, (a - 0.07) / 0.93))
        const shrink = 1 - s * s * (3 - 2 * s)
        tearData[n * 3] = t.x
        tearData[n * 3 + 1] = t.y
        tearData[n * 3 + 2] = t.r * grow * shrink
        n++
      }

      gl.uniform1f(u.time, reduce ? 0 : (now - start) / 1000)
      gl.uniform1f(u.open, openAt(now) * (1 + scrollOpen.current))
      gl.uniform1f(u.split, reduce ? 1 : split.current)
      gl.uniform2f(u.mouse, mouse.x, mouse.y)
      gl.uniform1f(u.mouseOn, mouse.on && !reduce ? 0.075 : 0)
      gl.uniform2f(u.parallax, par.x, par.y)
      gl.uniform3fv(u.tears, tearData)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      if (ready) canvas.dataset.ready = "true"
      if (!reduce && visible) raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf && !disposed) raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) kick()
    })
    io.observe(host)
    const ro = new ResizeObserver(kick)
    ro.observe(host)

    Promise.all([
      loadImage(paper),
      loadImage(under),
      hand ? loadImage(hand) : Promise.resolve(null),
      field ? loadImage(field) : Promise.resolve(null),
    ])
      .then(([p, un, hd, fd]) => {
        if (disposed) return
        texture(0, p)
        texture(1, un)
        texture(2, hd)
        texture(3, fd)
        if (fd) gl.uniform1f(U("uFieldAR"), fd.naturalWidth / fd.naturalHeight)
        gl.uniform1f(u.paperAR, p.naturalWidth / p.naturalHeight)
        gl.uniform1f(u.underAR, un.naturalWidth / un.naturalHeight)
        ready = true
        readyAt = performance.now()
        kick()
      })
      .catch(() => {
        // textures failed: leave the CSS sky in place
      })

    return () => {
      disposed = true
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
      host.removeEventListener("pointerdown", onDown)
    }
  }, [mode, paper, under, hand, field, tearLife])

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />
}
