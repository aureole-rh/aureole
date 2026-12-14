import {
  Hand,
  KeyRound,
  ListChecks,
  LockKeyhole,
  ServerCog,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

import { Lines } from "@/components/halden/reveal"

/* Only capabilities that exist in the product today. */
const CONTROLS: readonly { icon: LucideIcon; label: string; note: string }[] = [
  {
    icon: KeyRound,
    label: "OAuth authorization",
    note: "An agent connects only after you approve it in your browser. No API key sits in a config file.",
  },
  {
    icon: LockKeyhole,
    label: "Vault",
    note: "Logins and 2FA secrets are stored encrypted and filled by name.",
  },
  {
    icon: ShieldCheck,
    label: "Credential handling",
    note: "Secrets are typed into the desktop, not returned to the agent, and known values are masked in its output.",
  },
  {
    icon: ServerCog,
    label: "Isolated environment",
    note: "Work runs on a separate cloud machine with its own disk, not on your laptop.",
  },
  {
    icon: ListChecks,
    label: "Activity audit trail",
    note: "Every tool call and every handoff is recorded with who acted and when.",
  },
  {
    icon: Hand,
    label: "Human takeover",
    note: "Agent actions wait while you hold control. Hand it back when you are done.",
  },
]

/* 07 — trust: boundaries, authorization, visibility, accountability. */
export function Trust() {
  return (
    <section className="hd-section hd-trust" aria-label="Security and trust">
      <div className="hd-trust-grid">
        <div className="hd-trust-head">
          <p className="hd-kicker hd-eyebrow" data-reveal>
            Security and trust
          </p>
          <h2 className="hd-h2 hd-serif" data-lines>
            <Lines lines={["Control is not", "an afterthought."]} />
          </h2>
          <p className="hd-p" data-reveal>
            Trust in autonomous systems takes more than intelligence. It takes
            boundaries, authorization, visibility and accountability. Aureole
            builds them into the environment where agents do their work.
          </p>
        </div>
        <ul className="hd-items hd-trust-list" data-reveal-group>
          {CONTROLS.map((c) => (
            <li key={c.label} className="hd-item" data-reveal>
              <c.icon aria-hidden="true" />
              <b>{c.label}</b>
              <span>{c.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
