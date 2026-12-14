"use client"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"

import { HaldenMark } from "@/components/halden/mark"
import { SkyTear, type SkyTearHandle } from "@/components/halden/sky-tear"
import { CLIENTS, ClientGlyph } from "@/components/halden/clients"
import { WatchVideo } from "@/components/halden/watch-video"
import { SocialLinks } from "@/components/halden/social-links"
import { useMarketingSession } from "@/components/marketing/shell"
import { BRAND } from "@/lib/brand"

const FACES = ["claude-desktop", "cursor", "codex", "gemini-cli"]

const MENU = [
  {
    href: "/#how-it-works",
    label: "How it works",
    note: "persist · observe · step in",
  },
  { href: "/#connect", label: "Connect an agent", note: "one URL" },
  { href: "/#pricing", label: "Pricing", note: "free to start" },
  { href: "/#faq", label: "Questions", note: "8" },
  { href: "/docs", label: "Docs", note: "10 clients" },
  { href: "/links", label: "Official links", note: BRAND.ticker },
] as const

export function Hero({ endpoint }: { endpoint: string }) {
  const { isSignedIn, isPending } = useMarketingSession()
  const [menuOpen, setMenuOpen] = useState(false)
  const [hintGone, setHintGone] = useState(false)
  const [copied, setCopied] = useState(false)
  const tear = useRef<SkyTearHandle>(null)
  const hero = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // scrolling down keeps tearing: the hole widens as the hero leaves
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const st = ScrollTrigger.create({
        trigger: hero.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => tear.current?.setScrollOpen(self.progress * 0.85),
      })
      gsap.to(".hd-nav", {
        yPercent: -40,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: hero.current,
          start: "40% top",
          end: "75% top",
          scrub: true,
        },
      })
      return () => st.kill()
    })
    return () => mm.revert()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const close = (e: PointerEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === "Escape") setMenuOpen(false)
        return
      }
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener("pointerdown", close)
    window.addEventListener("keydown", close)
    return () => {
      window.removeEventListener("pointerdown", close)
      window.removeEventListener("keydown", close)
    }
  }, [menuOpen])

  const primary = isSignedIn
    ? { href: "/desktop", label: "Open your desktop" }
    : { href: "/auth/sign-in?redirectTo=%2Fdesktop", label: "Get a desktop" }

  async function copy() {
    try {
      await navigator.clipboard.writeText(endpoint)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="hd-top">
      <section
        ref={hero}
        className="hd-hero"
        aria-label={`${BRAND.name}: ${BRAND.line}`}
      >
        <SkyTear
          mode="hero"
          handle={tear}
          paper="/art/halden/sky.webp"
          under="/art/halden/sun.webp"
          field="/art/halden/rays.webp"
          onFirstMove={() => setHintGone(true)}
        />

        <div className="hd-nav">
          <div ref={menuRef} className="hd-brandbox">
            <Link
              href="/"
              className="hd-brand"
              aria-label={`${BRAND.name} home`}
            >
              <HaldenMark />
              {BRAND.name}
            </Link>
            <button
              type="button"
              className="hd-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="hd-menu"
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
            <nav
              id="hd-menu"
              className="hd-menu"
              data-open={menuOpen}
              aria-label="Site"
            >
              {MENU.map((m) => (
                <Link
                  key={m.href}
                  href={m.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {m.label}
                  <small>{m.note}</small>
                </Link>
              ))}
            </nav>
          </div>
          <div className="hd-nav-right">
            <SocialLinks />
            {!isSignedIn && !isPending ? (
              <Link
                href="/auth/sign-in?redirectTo=%2Fdesktop"
                className="hd-signin hd-link"
              >
                Sign In
              </Link>
            ) : null}
            <Link href={primary.href} className="hd-btn hd-btn--blue">
              {primary.label}
            </Link>
          </div>
        </div>

        <p className="hd-hint" data-gone={hintGone}>
          Move to tear the sky
        </p>
      </section>

      <div className="hd-pitch hd-lg">
        <p className="hd-pitch-kicker">
          <span className="hd-faces" aria-hidden="true">
            {FACES.map((id) => {
              const c = CLIENTS.find((x) => x.id === id)!
              return (
                <span key={id} className="hd-face">
                  <ClientGlyph client={c} />
                </span>
              )
            })}
          </span>
          Works with Claude, Cursor, Codex and any MCP client
        </p>
        <h1 className="hd-pitch-h1 hd-serif">A computer for your agents.</h1>
        <p className="hd-pitch-lede">
          Persistent digital environments for autonomous work, built for
          continuity, visibility and human control. Give your AI agents a place
          to work independently, while you keep the authority to observe,
          intervene and decide.
        </p>
        <div className="hd-pitch-row">
          <div className="hd-url">
            <code title={endpoint}>{endpoint}</code>
            <button type="button" onClick={copy} aria-label="Copy MCP address">
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <Link href={primary.href} className="hd-btn hd-btn--blue">
            {isSignedIn ? "Open your desktop" : "Get started"}
          </Link>
          <WatchVideo />
          <Link href="/#shift" className="hd-link hd-explore">
            Explore Aureole
          </Link>
        </div>
      </div>
    </div>
  )
}
