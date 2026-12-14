"use client"

import { HydrationBoundary, type DehydratedState } from "@tanstack/react-query"
import Link from "next/link"

import { Auth } from "@/components/auth/auth"
import { HaldenMark } from "@/components/halden/mark"
import { InkToggle, usePaperInk } from "@/components/ink-toggle"
import { Organization } from "@/components/auth/organization/organization"
import { OrganizationSwitcher } from "@/components/auth/organization/organization-switcher"
import { ProductHeader } from "@/components/product-header"
import { Settings } from "@/components/auth/settings/settings"

function PaperCanvas({
  children,
  sheet,
}: {
  children: React.ReactNode
  sheet?: boolean
}) {
  const { dataInk } = usePaperInk()

  return (
    <div
      data-marketing
      data-ink={dataInk}
      data-sheet={sheet ? "" : undefined}
      className="min-h-svh"
    >
      {children}
    </div>
  )
}

function WorkspaceNavHeader({
  section,
  width,
  hideSettings = false,
}: {
  section: string
  width: string
  hideSettings?: boolean
}) {
  return (
    <ProductHeader
      className={width}
      meta={
        <span className="hidden truncate font-mono text-[11px] text-[var(--fg-muted)] sm:inline">
          {section}
        </span>
      }
    >
      <OrganizationSwitcher compact hideSettings={hideSettings} />
      <InkToggle />
      <Link
        href="/desktop"
        className="inline-flex min-h-11 shrink-0 items-center font-medium text-[var(--accent-cobalt)] transition-opacity hover:opacity-80"
      >
        desktop
      </Link>
    </ProductHeader>
  )
}

export function AuthScreen({ path }: { path: string }) {
  return (
    <div data-marketing data-ink="paper" className="hd-auth">
      <Link href="/" className="hd-auth-brand" aria-label="Aureole home">
        <HaldenMark />
        Aureole
      </Link>
      <div className="hd-auth-grid">
        <section className="hd-auth-copy" aria-label="What you get">
          <h1 className="hd-serif">
            Your agent&apos;s desktop is where you left it.
          </h1>
          <ul>
            <li>Signed in to the sites it uses, between every run</li>
            <li>Watch it live, and take over for a login or 2FA</li>
            <li>One MCP address for Claude, Codex, Cursor and more</li>
          </ul>
        </section>
        <main className="hd-auth-card">
          <Auth path={path} socialPosition="top" />
          <p className="hd-auth-foot">
            Free plan, no card. By continuing you accept the{" "}
            <Link href="/legal/terms">Terms</Link> and{" "}
            <Link href="/legal/privacy">Privacy policy</Link>.
          </p>
        </main>
      </div>
    </div>
  )
}

export function SettingsScreen({
  path,
  state,
  openMenu = false,
}: {
  path: string
  state: DehydratedState
  openMenu?: boolean
}) {
  return (
    <HydrationBoundary state={state}>
      <PaperCanvas sheet>
        <WorkspaceNavHeader section="settings" width="max-w-7xl" hideSettings />
        <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6">
          <Settings path={path} openMenu={openMenu} />
        </main>
      </PaperCanvas>
    </HydrationBoundary>
  )
}

export function OrganizationScreen({
  path,
  state,
}: {
  path: string
  state: DehydratedState
}) {
  return (
    <HydrationBoundary state={state}>
      <PaperCanvas>
        <WorkspaceNavHeader section="organization" width="max-w-5xl" />
        <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
          <Organization path={path} />
        </main>
      </PaperCanvas>
    </HydrationBoundary>
  )
}
