"use client"

import { Check } from "lucide-react"
import Link from "next/link"

import { Lines } from "@/components/halden/reveal"
import { useMarketingSession } from "@/components/marketing/shell"
import { DESKTOP_IDLE_MINUTES } from "@/lib/desktop-idle"
import { PAID_PLANS_LIVE, settingsBillingPath } from "@/lib/settings-billing"

const PLANS = [
  {
    id: "free",
    name: "Free",
    tag: "open now",
    price: "$0",
    cadence: "No card needed",
    blurb: "Feel what a desktop that stays signed in is like.",
    features: [
      `1 persistent desktop, pauses after ${DESKTOP_IDLE_MINUTES} idle minutes`,
      "300 MCP tool calls a day",
      "3 checkpoints",
      "Live view and instant takeover",
      "30-day audit trail",
    ],
    cta: "Start free",
    signedIn: { label: "Open your desktop", href: "/desktop" },
    primary: false,
  },
  {
    id: "personal",
    name: "Personal",
    tag: PAID_PLANS_LIVE ? "7-day trial" : "coming soon",
    price: "",
    cadence: PAID_PLANS_LIVE ? "per month" : "price announced soon",
    blurb: "Your own desktop, all day, for daily agent work.",
    features: [
      "1 desktop, 4 vCPU and 8 GB RAM",
      "Unlimited MCP tool calls",
      "10 checkpoints",
      "Live view and instant takeover",
      "30-day audit trail",
    ],
    cta: "Start a trial",
    signedIn: { label: "Manage plan", href: settingsBillingPath },
    primary: true,
  },
  {
    id: "team",
    name: "Team",
    tag: PAID_PLANS_LIVE ? "per seat" : "coming soon",
    price: "",
    cadence: PAID_PLANS_LIVE
      ? "per seat, per month"
      : "per seat, price announced soon",
    blurb: "One desktop per member, watched together.",
    features: [
      "A desktop for every member",
      "Shared live view and handoff",
      "25 checkpoints per desktop",
      "Unlimited calls and roles",
      "90-day audit trail",
    ],
    cta: "Create a team",
    signedIn: { label: "Manage team plan", href: "/organization/billing" },
    primary: false,
  },
] as const

const SEATS = ["0% 0%", "100% 0%", "0% 100%", "100% 100%"]

export function Pricing() {
  const { isSignedIn } = useMarketingSession()
  return (
    <section id="pricing" className="hd-section" aria-label="Pricing">
      <div className="hd-skyroom">
        <h2 className="hd-h2 hd-serif" data-lines>
          <Lines lines={["Start free.", "Keep it as long as you like."]} />
        </h2>
        <p className="hd-p" style={{ marginTop: 18 }} data-reveal>
          {PAID_PLANS_LIVE
            ? "Free is open today. Personal and Team add room for everyday and shared work."
            : "Every account runs free today. Personal and Team are coming soon."}
        </p>
        <div className="hd-plans" data-reveal-group>
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className="hd-plan hd-lg"
              data-primary={plan.primary}
              data-reveal
            >
              <div className="hd-plan-name">
                <span>{plan.name}</span>
                <small>{plan.tag}</small>
              </div>
              {plan.id !== "free" && !PAID_PLANS_LIVE ? (
                <div
                  className="hd-plan-price"
                  aria-label="Price announced soon"
                >
                  $
                  {/* placeholder digits, blurred: the real price is not in the page */}
                  <span
                    aria-hidden="true"
                    style={{ filter: "blur(9px)", userSelect: "none" }}
                  >
                    88
                  </span>
                </div>
              ) : (
                <div className="hd-plan-price">{plan.price}</div>
              )}
              <div className="hd-plan-cad">{plan.cadence}</div>
              <p className="hd-plan-blurb">{plan.blurb}</p>
              {plan.id === "team" ? (
                <div className="hd-seats">
                  <span className="hd-seat-faces" aria-hidden="true">
                    {SEATS.map((pos) => (
                      <span
                        key={pos}
                        className="hd-seat"
                        style={{ backgroundPosition: pos }}
                      />
                    ))}
                  </span>
                  each member, their own machine
                </div>
              ) : null}
              <ul>
                {plan.features.map((f) => (
                  <li key={f}>
                    <Check aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
              {plan.id !== "free" && !PAID_PLANS_LIVE ? (
                <span
                  className="hd-btn hd-btn--glass"
                  aria-disabled="true"
                  style={{ opacity: 0.6, cursor: "default" }}
                >
                  Coming soon
                </span>
              ) : (
                <Link
                  href={
                    isSignedIn
                      ? plan.signedIn.href
                      : "/auth/sign-in?redirectTo=%2Fdesktop"
                  }
                  className={`hd-btn ${plan.primary && PAID_PLANS_LIVE ? "hd-btn--blue" : plan.id === "free" && !PAID_PLANS_LIVE ? "hd-btn--blue" : "hd-btn--glass"}`}
                >
                  {isSignedIn ? plan.signedIn.label : plan.cta}
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
