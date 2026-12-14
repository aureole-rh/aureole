import { AtSign, BadgeCheck, Ban, Link2, MessageSquareOff } from "lucide-react"

import { ContractAddressChip } from "@/components/marketing/contract-address-chip"
import { BRAND } from "@/lib/brand"
import { CONTACT_EMAIL, X_HANDLE } from "@/lib/official-links"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Official links",
  description: `Official ${BRAND.name} accounts, the ${BRAND.chain} contract and contact. Any other link, airdrop, eligibility checker or direct message is fake.`,
  path: "/links",
})

const RULES = [
  {
    icon: Ban,
    title: "No airdrops, ever",
    body: `There is no ${BRAND.ticker} airdrop, claim page or eligibility checker. Anyone offering one is not us.`,
  },
  {
    icon: MessageSquareOff,
    title: "We never DM first",
    body: "Support never starts a private conversation, and never asks for a seed phrase or a wallet signature.",
  },
  {
    icon: BadgeCheck,
    title: "If it is not here, it is not ours",
    body: "New accounts and the contract are posted on this page before anywhere else.",
  },
] as const

export default function LinksPage() {
  const rows = [
    {
      icon: AtSign,
      label: "X",
      value: X_HANDLE ? `@${X_HANDLE}` : "",
      href: X_HANDLE ? `https://x.com/${X_HANDLE}` : "",
    },
    {
      icon: Link2,
      label: "Email",
      value: CONTACT_EMAIL,
      href: CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : "",
    },
  ]

  return (
    <section className="hd-section hd-links" aria-label="Official links">
      <div className="hd-skyroom hd-links-room">
        <div className="hd-links-copy">
          <h1 className="hd-h2 hd-serif">Official links</h1>
          <p>
            The only {BRAND.name} accounts, contract and inbox. Check a link
            here before you trust it.
          </p>
        </div>

        <div className="hd-links-card hd-lg">
          {rows.map((r) => (
            <div key={r.label} className="hd-links-row">
              <span className="hd-links-label">
                <r.icon aria-hidden="true" />
                {r.label}
              </span>
              {r.value ? (
                <a
                  href={r.href}
                  {...(r.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="hd-links-value"
                >
                  {r.value}
                </a>
              ) : (
                <span className="hd-links-soon">Announced here first</span>
              )}
            </div>
          ))}
          <div className="hd-links-row hd-links-row--ca">
            <span className="hd-links-label">
              {BRAND.ticker}
              <small>{BRAND.chain}</small>
            </span>
            <ContractAddressChip full />
          </div>
        </div>
      </div>

      <div className="hd-cards hd-links-rules" data-reveal-group>
        {RULES.map((r) => (
          <article key={r.title} className="hd-card" data-reveal>
            <r.icon aria-hidden="true" className="hd-links-ico" />
            <h3>{r.title}</h3>
            <p className="hd-card-today">{r.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
