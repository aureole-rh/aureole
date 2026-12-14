"use client"

import { gsap } from "gsap"
import {
  Archive,
  Bell,
  Cookie,
  Eye,
  FileText,
  Globe,
  Hand,
  History,
  HardDrive,
  ListChecks,
  MousePointerClick,
  RotateCcw,
  ShieldCheck,
  SquareTerminal,
  Moon,
  Trash2,
  type LucideIcon,
} from "lucide-react"
import { useEffect, useRef, useState } from "react"

import { Lines } from "@/components/halden/reveal"
import { DESKTOP_IDLE_MINUTES } from "@/lib/desktop-idle"

type Tab = {
  id: string
  label: string
  heading: string
  body: string
  items: readonly { icon: LucideIcon; label: string; note: string }[]
  tag: string
  bars: readonly number[]
  hot: number
  guide: number
  guideLabel: string
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

/* Bar charts are an example week, labelled as such on the card. */
const TABS: readonly Tab[] = [
  {
    id: "persist",
    label: "Persist",
    heading: "A desktop that stays signed in",
    body: "Tabs, cookies, files and notes in /home stay exactly where your agent left them. When it goes quiet the machine pauses instead of resetting.",
    items: [
      {
        icon: Cookie,
        label: "Signed-in tabs",
        note: "Cookies kept, logins refilled from your vault",
      },
      {
        icon: HardDrive,
        label: "Durable /home",
        note: "Files and notes on its own disk",
      },
      {
        icon: Moon,
        label: "Idle pause",
        note: `Pauses after ${DESKTOP_IDLE_MINUTES} quiet minutes`,
      },
      {
        icon: History,
        label: "Clean resume",
        note: "Wakes up where it stopped",
      },
    ],
    tag: "Resumes",
    bars: [14, 56, 74, 100, 74, 56, 56],
    hot: 2,
    guide: 60,
    guideLabel: "state kept",
  },
  {
    id: "connect",
    label: "Connect",
    heading: "One address for every agent",
    body: "Point Claude, Cursor, Codex or any MCP client at one URL. You approve the sign-in in your browser once. No API key, no local daemon.",
    items: [
      { icon: Globe, label: "Browser", note: "Headed Chrome driven over CDP" },
      {
        icon: MousePointerClick,
        label: "Native apps",
        note: "Linux UI through accessibility trees",
      },
      {
        icon: SquareTerminal,
        label: "Shell",
        note: "Commands run inside the VM",
      },
      {
        icon: FileText,
        label: "Files",
        note: "Drop files in, download its results",
      },
    ],
    tag: "Tool calls",
    bars: [40, 48, 62, 70, 96, 30, 22],
    hot: 4,
    guide: 38,
    guideLabel: "300 / day on Free",
  },
  {
    id: "step-in",
    label: "Step in",
    heading: "Take the wheel when it hesitates",
    body: "Get a ping on Telegram, Slack or Discord when your agent hits a 2FA prompt or a captcha. Take over from any browser tab, then hand it back. Agent actions wait while you hold control.",
    items: [
      {
        icon: Eye,
        label: "Live view",
        note: "The real screen, streamed over VNC",
      },
      {
        icon: Hand,
        label: "Take over",
        note: "Agent actions pause while you drive",
      },
      {
        icon: Bell,
        label: "Alerts on your phone",
        note: "Telegram, Slack or Discord when it needs you",
      },
      {
        icon: ListChecks,
        label: "Audit trail",
        note: "Every tool call and handoff logged",
      },
    ],
    tag: "Handoffs",
    bars: [30, 44, 58, 88, 72, 90, 64],
    hot: 3,
    guide: 50,
    guideLabel: "you stepped in",
  },
  {
    id: "rewind",
    label: "Rewind",
    heading: "Save the machine before risky work",
    body: "Checkpoint the whole desktop before a migration or a bulk edit, and roll it back in one click if the run goes wrong.",
    items: [
      { icon: Archive, label: "Checkpoints", note: "Snapshot the whole VM" },
      { icon: RotateCcw, label: "Restore", note: "Roll back in one click" },
      {
        icon: ShieldCheck,
        label: "Isolation",
        note: "Its own microVM and disk",
      },
      { icon: Trash2, label: "Wipe", note: "Pause, reset or end it anytime" },
    ],
    tag: "Checkpoints",
    bars: [52, 92, 66, 60, 78, 36, 44],
    hot: 1,
    guide: 30,
    guideLabel: "restore point",
  },
]

const STEP_MS = 4200

export function Features() {
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [out, setOut] = useState(false)
  const [auto, setAuto] = useState(true)
  const [paused, setPaused] = useState(false)
  const progress = useRef<HTMLElement>(null)
  const tween = useRef<gsap.core.Tween | null>(null)
  const visual = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const glass = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  // copy swaps after a blur-out, then returns
  useEffect(() => {
    if (active === shown) return
    setOut(true)
    const t = window.setTimeout(() => {
      setShown(active)
      setOut(false)
    }, 320)
    return () => window.clearTimeout(t)
  }, [active, shown])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), {
      threshold: 0.25,
    })
    if (section.current) io.observe(section.current)
    return () => io.disconnect()
  }, [])

  // the thin line under the active tab fills, then the next tab takes over
  useEffect(() => {
    tween.current?.kill()
    const el = progress.current
    if (!el) return
    if (!auto) {
      gsap.set(el, { scaleX: 0 })
      return
    }
    tween.current = gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: STEP_MS / 1000,
        ease: "none",
        paused: true,
        onComplete: () => setActive((a) => (a + 1) % TABS.length),
      }
    )
    return () => {
      tween.current?.kill()
    }
  }, [active, auto])

  useEffect(() => {
    const t = tween.current
    if (!t) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (paused || !inView || reduce) t.pause()
    else t.play()
  }, [paused, inView, active, auto])

  // the image drifts against the pointer; the chart card follows it and tilts
  useEffect(() => {
    const host = visual.current
    if (!host || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return
    const imgX = gsap.quickTo(img.current, "x", {
      duration: 0.8,
      ease: "power3.out",
    })
    const imgY = gsap.quickTo(img.current, "y", {
      duration: 0.8,
      ease: "power3.out",
    })
    const gx = gsap.quickTo(glass.current, "x", {
      duration: 0.9,
      ease: "power3.out",
    })
    const gy = gsap.quickTo(glass.current, "y", {
      duration: 0.9,
      ease: "power3.out",
    })
    const rx = gsap.quickTo(glass.current, "rotationX", {
      duration: 0.9,
      ease: "power3.out",
    })
    const ry = gsap.quickTo(glass.current, "rotationY", {
      duration: 0.9,
      ease: "power3.out",
    })
    gsap.set(glass.current, { transformPerspective: 800 })
    const move = (e: PointerEvent) => {
      const r = host.getBoundingClientRect()
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2
      imgX(-nx * 10)
      imgY(-ny * 10)
      gx(nx * 14)
      gy(ny * 14)
      ry(nx * 4)
      rx(-ny * 4)
    }
    const leave = () => {
      imgX(0)
      imgY(0)
      gx(0)
      gy(0)
      rx(0)
      ry(0)
    }
    host.addEventListener("pointermove", move)
    host.addEventListener("pointerleave", leave)
    return () => {
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerleave", leave)
    }
  }, [])

  const tab = TABS[shown]
  const chart = TABS[active]

  return (
    <section
      ref={section}
      id="how-it-works"
      className="hd-section"
      aria-label="How it works"
    >
      <div className="hd-sec-head">
        <h2 className="hd-h2 hd-serif" data-lines>
          <Lines
            lines={["Your workspace stays.", "Even when your laptop doesn’t."]}
          />
        </h2>
        <p className="hd-p" data-reveal>
          An agent&rsquo;s working environment should not depend on the device
          its owner carries. Files and working state live on a cloud desktop
          that pauses when idle and resumes where it stopped.
        </p>
      </div>
      <div className="hd-feat" data-reveal-group>
        <div className="hd-feat-copy">
          <div
            className="hd-tabs"
            role="tablist"
            aria-label="What a desktop does"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            data-reveal
          >
            <span
              className="hd-tab-slab"
              aria-hidden="true"
              style={{ transform: `translateX(${active * 100}%)` }}
            />
            {TABS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                id={`hd-tab-${t.id}`}
                aria-selected={i === active}
                aria-controls="hd-tabpanel"
                className="hd-tab"
                onClick={() => {
                  setAuto(false)
                  setActive(i)
                }}
              >
                {t.label}
                {i === active ? (
                  <span className="hd-tab-progress" aria-hidden="true">
                    <i ref={progress} />
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          <div
            id="hd-tabpanel"
            role="tabpanel"
            aria-labelledby={`hd-tab-${tab.id}`}
            className="hd-feat-text"
            data-out={out}
          >
            <h2 className="hd-h2 hd-serif" data-reveal>
              {tab.heading}
            </h2>
            <p className="hd-p" data-reveal>
              {tab.body}
            </p>
          </div>

          <ul className="hd-items hd-feat-text" data-out={out}>
            {tab.items.map((it) => (
              <li key={it.label} className="hd-item" data-reveal>
                <it.icon aria-hidden="true" />
                <b>{it.label}</b>
                <span>{it.note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div ref={visual} className="hd-visual" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            src="/art/halden/statues.webp"
            alt="Sandstone statues under a cloudy sky, a sliver of torn paper at the right edge"
            loading="lazy"
          />
          <div ref={glass} className="hd-glass">
            <div
              className="hd-chart"
              role="img"
              aria-label={`${chart.tag}, example week, highest on ${DAYS[chart.hot]}`}
            >
              <div className="hd-chart-head">
                <span>{chart.tag}</span>
                <span>example week</span>
              </div>
              <div className="hd-bars">
                <span
                  className="hd-guide"
                  style={{ bottom: `${chart.guide}%` }}
                >
                  <em>{chart.guideLabel}</em>
                </span>
                {chart.bars.map((b, i) => (
                  <span
                    key={DAYS[i]}
                    className="hd-bar"
                    data-hot={i === chart.hot}
                    style={{ height: `${b}%`, transitionDelay: `${i * 45}ms` }}
                  />
                ))}
              </div>
              <div className="hd-days" aria-hidden="true">
                {DAYS.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
