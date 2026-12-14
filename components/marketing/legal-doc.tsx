import Link from "next/link"

export type LegalTab = "privacy" | "terms" | "disclaimer"

const TABS: readonly { id: LegalTab; label: string; href: string }[] = [
  { id: "privacy", label: "Privacy", href: "/legal/privacy" },
  { id: "terms", label: "Terms", href: "/legal/terms" },
  { id: "disclaimer", label: "Disclaimer", href: "/legal/disclaimer" },
]

export function LegalDoc({
  activeTab,
  title,
  subtitle,
  lastUpdated,
  children,
}: {
  activeTab: LegalTab
  filename?: string
  title: string
  subtitle: string
  lastUpdated: string
  children: React.ReactNode
}) {
  return (
    <section className="hd-section" style={{ paddingBottom: 96 }}>
      <div style={{ maxWidth: 760 }}>
        <nav
          aria-label="Legal documents"
          className="flex gap-1 border-b border-[var(--hairline)]"
        >
          {TABS.map((tab) => {
            const active = tab.id === activeTab
            return (
              <Link
                key={tab.id}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`-mb-px border-b-2 px-3 py-3 text-[14.5px] transition-colors ${
                  active
                    ? "border-[var(--accent-blue)] text-[var(--fg-ink)]"
                    : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg-ink)]"
                }`}
              >
                {tab.label}
              </Link>
            )
          })}
        </nav>
        <header style={{ marginTop: 44 }}>
          <h1 className="hd-h2 hd-serif">{title}</h1>
          <p className="hd-p" style={{ marginTop: 14 }}>
            {subtitle}
          </p>
          <p className="hd-kicker" style={{ marginTop: 10 }}>
            Updated {lastUpdated}
          </p>
        </header>
        <div className="mt-10 space-y-9 border-t border-[var(--hairline)] pt-10 text-[16px] leading-relaxed text-[var(--fg-muted)] [&_a]:text-[var(--accent-blue)] [&_h2]:mb-3 [&_h2]:text-[19px] [&_h2]:font-medium [&_h2]:tracking-tight [&_h2]:text-[var(--fg-ink)] [&_li]:ml-5 [&_li]:list-disc [&_strong]:font-medium [&_strong]:text-[var(--fg-ink)] [&_ul]:mt-2 [&_ul]:space-y-1.5">
          {children}
        </div>
      </div>
    </section>
  )
}
