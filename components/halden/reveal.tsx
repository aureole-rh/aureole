"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect } from "react"

/**
 * One scroll grammar for the whole sheet:
 * - [data-reveal] blocks fade and rise 26px as they enter, staggered per group
 * - [data-lines] headings slide each line up from behind its mask
 * Content stays visible when JS or motion is off.
 */
export function ScrollReveals() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const groups = new Map<Element, HTMLElement[]>()
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const g = el.closest("[data-reveal-group]") ?? el
        groups.set(g, [...(groups.get(g) ?? []), el])
      })
      groups.forEach((els, g) => {
        gsap.set(els, { opacity: 0, y: 26 })
        ScrollTrigger.create({
          trigger: g,
          start: "top 86%",
          once: true,
          onEnter: () =>
            gsap.to(els, {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              stagger: 0.07,
              clearProps: "transform,will-change",
            }),
        })
      })
      gsap.utils.toArray<HTMLElement>("[data-lines]").forEach((h) => {
        const lines = h.querySelectorAll(".hd-line > span")
        gsap.set(lines, { yPercent: 110 })
        ScrollTrigger.create({
          trigger: h,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(lines, {
              yPercent: 0,
              duration: 1,
              ease: "expo.out",
              stagger: 0.09,
            }),
        })
      })
      ScrollTrigger.refresh()
    })
    return () => mm.revert()
  }, [])
  return null
}

/** A heading set as masked lines for the line reveal. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((l) => (
        <span key={l} className="hd-line">
          <span>{l}</span>
        </span>
      ))}
    </>
  )
}
