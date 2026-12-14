"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { createContext, useContext, useRef, useState } from "react"

import { HaldenMark } from "@/components/halden/mark"
import { ScrollReveals } from "@/components/halden/reveal"
import { XLink } from "@/components/halden/x-link"
import { AnnouncementBar } from "@/components/marketing/announcement-bar"
import { authClient } from "@/lib/auth-client"
import { BRAND } from "@/lib/brand"
import { CONNECT_LINKS } from "@/lib/official-links"

type Toast = { title: string; message: string } | null
type MarketingSessionState = {
  isSignedIn: boolean
  isPending: boolean
}

const ToastContext = createContext<(title: string, message: string) => void>(
  () => {}
)
const MarketingSessionContext = createContext<MarketingSessionState>({
  isSignedIn: false,
  isPending: true,
})

export function useSketchToast() {
  return useContext(ToastContext)
}

export function useMarketingSession() {
  return useContext(MarketingSessionContext)
}

/** Kept for callers of the old sandbox; the landing no longer has one. */
export function requestSandboxTask(_name: string) {}

function TopBar({ isSignedIn }: { isSignedIn: boolean }) {
  return (
    <header className="hd-bar-top">
      <Link href="/" className="hd-brand" aria-label={`${BRAND.name} home`}>
        <HaldenMark />
        {BRAND.name}
      </Link>
      <nav aria-label="Site">
        <Link href="/#how-it-works" className="hd-link hd-hide-sm">
          How it works
        </Link>
        <Link href="/#pricing" className="hd-link hd-hide-sm">
          Pricing
        </Link>
        <Link href="/docs" className="hd-link">
          Docs
        </Link>
        <XLink className="hd-xlink hd-xlink--bar" />
        <Link
          href={isSignedIn ? "/desktop" : "/auth/sign-in?redirectTo=%2Fdesktop"}
          className="hd-btn hd-btn--blue"
        >
          {isSignedIn ? "Open your desktop" : "Get a desktop"}
        </Link>
      </nav>
    </header>
  )
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession()
  const isSignedIn = Boolean(session?.user)
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [toast, setToast] = useState<Toast>(null)
  const hideTimer = useRef<number | null>(null)

  function showToast(title: string, message: string) {
    setToast({ title, message })
    if (hideTimer.current) window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => setToast(null), 3200)
  }

  return (
    <MarketingSessionContext.Provider value={{ isSignedIn, isPending }}>
      <ToastContext.Provider value={showToast}>
        <div data-marketing data-ink="paper" className="hd-desk">
          <AnnouncementBar />
          <div className="hd-sheet">
            {isHome ? null : <TopBar isSignedIn={isSignedIn} />}
            <main>{children}</main>
            <footer className="hd-foot">
              <span>
                © 2026 {BRAND.name} · {BRAND.ticker}
              </span>
              <nav aria-label="Footer">
                <Link href="/docs" className="hd-link">
                  Docs
                </Link>
                <Link href="/links" className="hd-link">
                  Official links
                </Link>
                <Link href="/legal/privacy" className="hd-link">
                  Privacy
                </Link>
                <Link href="/legal/terms" className="hd-link">
                  Terms
                </Link>
                <Link href="/legal/disclaimer" className="hd-link">
                  Disclaimer
                </Link>
                {CONNECT_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="hd-link"
                    {...(l.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </footer>
          </div>
          <div
            role="status"
            aria-live="polite"
            className={`fixed right-5 bottom-5 z-50 max-w-xs border border-[var(--border-subtle)] bg-white px-4 py-3 transition-all duration-300 ${
              toast
                ? "translate-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            {toast ? (
              <>
                <p className="text-sm font-medium">{toast.title}</p>
                <p className="mt-0.5 font-mono text-[12px] text-[var(--fg-muted)]">
                  {toast.message}
                </p>
              </>
            ) : null}
          </div>
          <ScrollReveals key={pathname} />
        </div>
      </ToastContext.Provider>
    </MarketingSessionContext.Provider>
  )
}
