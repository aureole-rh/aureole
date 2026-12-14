"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import { useEffect, useRef } from "react"

import { Lines } from "@/components/halden/reveal"
import { SkyTear, type SkyTearHandle } from "@/components/halden/sky-tear"
import { useMarketingSession } from "@/components/marketing/shell"

/* Day tears away to night as the band scrolls up the screen. */
export function NightBand() {
  const { isSignedIn } = useMarketingSession()
  const tear = useRef<SkyTearHandle>(null)
  const band = useRef<HTMLElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      tear.current?.setSplit(0)
      const st = ScrollTrigger.create({
        trigger: band.current,
        start: "top 92%",
        end: "center 55%",
        scrub: 0.6,
        onUpdate: (self) =>
          tear.current?.setSplit(gsap.parseEase("power2.out")(self.progress)),
      })
      return () => st.kill()
    })
    mm.add("(prefers-reduced-motion: reduce)", () => {
      tear.current?.setSplit(1)
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={band}
      className="hd-night"
      aria-label="Let agents work. Keep control."
    >
      <SkyTear
        mode="night"
        handle={tear}
        paper="/art/halden/sky.webp"
        under="/art/halden/night.webp"
        tearLife={3.6}
      />
      <div className="hd-night-ui">
        <h2 className="hd-serif" data-lines>
          <Lines lines={["Let agents work.", "Keep control."]} />
        </h2>
        <div className="hd-night-foot">
          <p>
            AI can execute. Humans retain authority.
            <small className="hd-night-motto">
              A persistent environment for autonomous digital work.
            </small>
          </p>
          <Link
            href={
              isSignedIn ? "/desktop" : "/auth/sign-in?redirectTo=%2Fdesktop"
            }
            className="hd-btn hd-btn--white"
          >
            {isSignedIn ? "Open your desktop" : "Enter Aureole"}
          </Link>
        </div>
      </div>
    </section>
  )
}
