import {
  Archive,
  AppWindow,
  History,
  KeyRound,
  Users,
  type LucideIcon,
} from "lucide-react"

import { CLIENTS, ClientGlyph } from "@/components/halden/clients"
import { Lines } from "@/components/halden/reveal"

type Source =
  | { kind: "client"; id: string; meta: string }
  | { kind: "icon"; icon: LucideIcon; label: string; meta: string }

type Flow = {
  source: Source
  title: string
  body: string
  tools: readonly string[]
}

/* Every tool named here is a real MCP tool or panel in Aureole. */
const FLOWS: readonly Flow[] = [
  {
    source: { kind: "client", id: "claude-code", meta: "over /mcp" },
    title: "Morning pull request triage",
    body: "Reads the pull requests that landed overnight and updates the tickets, in browser tabs that are still signed in from yesterday.",
    tools: ["desktop_browser", "signed-in tabs"],
  },
  {
    source: { kind: "client", id: "cursor", meta: "over /mcp" },
    title: "Reports from your dashboards",
    body: "Opens billing and analytics dashboards, exports the CSVs to ~/Downloads, and summarizes what moved. You grab the files from the panel.",
    tools: ["desktop_browser", "desktop_file"],
  },
  {
    source: { kind: "client", id: "claude-desktop", meta: "live view" },
    title: "2FA handed to you",
    body: "Hits a code prompt and pauses cleanly. Your phone gets the alert, you take over in the browser, approve, and give control back.",
    tools: ["request_human", "alerts"],
  },
  {
    source: { kind: "client", id: "codex", meta: "always-on shell" },
    title: "Builds that outlive the lid",
    body: "Keeps dev servers, test suites and long compiles running in the cloud after your laptop goes to sleep.",
    tools: ["desktop_shell", "durable /home"],
  },
  {
    source: {
      kind: "icon",
      icon: History,
      label: "Checkpoint",
      meta: "disk and memory",
    },
    title: "A save point before risky work",
    body: "Saves the whole machine before a migration or a bulk account change, then rewinds it in one click if something breaks.",
    tools: ["desktop_snapshot", "restore"],
  },
  {
    source: {
      kind: "icon",
      icon: KeyRound,
      label: "Vault",
      meta: "site-bound secrets",
    },
    title: "Sign-ins without sharing passwords",
    body: "Fills a saved login or the current 2FA code into the page by name. The agent never sees the value, and it only works on the sites you chose.",
    tools: ["desktop_secret", "redacted output"],
  },
  {
    source: {
      kind: "icon",
      icon: Archive,
      label: "Research desk",
      meta: "~/notes",
    },
    title: "Research that piles up",
    body: "Collects notes, PDFs and bookmarks in one home folder for weeks, so every session starts where the last one stopped.",
    tools: ["desktop_file", "~/notes"],
  },
  {
    source: {
      kind: "icon",
      icon: AppWindow,
      label: "Linux desktop",
      meta: "accessibility tree",
    },
    title: "Apps that have no API",
    body: "Reads and drives native windows through the accessibility tree, clicking and typing right next to the browser.",
    tools: ["desktop_ui", "desktop_click"],
  },
  {
    source: {
      kind: "icon",
      icon: Users,
      label: "Team",
      meta: "shared live view",
    },
    title: "A run the whole team can watch",
    body: "Teammates follow an agent live in their own browser, read the audit tape, and step in when it asks.",
    tools: ["live view", "audit tape"],
  },
]

function SourceMark({ source }: { source: Source }) {
  if (source.kind === "client") {
    const client = CLIENTS.find((c) => c.id === source.id)
    if (!client) return null
    return (
      <>
        <span className="hd-flow-mark" aria-hidden="true">
          <ClientGlyph client={client} />
        </span>
        <span className="hd-flow-src">
          <b>{client.label}</b>
          <span>{source.meta}</span>
        </span>
      </>
    )
  }
  const Icon = source.icon
  return (
    <>
      <span className="hd-flow-mark" aria-hidden="true">
        <Icon />
      </span>
      <span className="hd-flow-src">
        <b>{source.label}</b>
        <span>{source.meta}</span>
      </span>
    </>
  )
}

export function Workflows() {
  return (
    <section className="hd-section hd-flows" aria-label="Workflows">
      <div className="hd-sec-head">
        <h2 className="hd-h2 hd-serif" data-lines>
          <Lines lines={["What agents get done", "on their own desk"]} />
        </h2>
        <p className="hd-p" data-reveal>
          Real jobs people hand to an agent once it has a computer that stays
          signed in, keeps its files and can call for help.
        </p>
      </div>
      <div className="hd-flow-grid" data-reveal-group>
        {FLOWS.map((f) => (
          <article key={f.title} className="hd-flow" data-reveal>
            <header className="hd-flow-head">
              <SourceMark source={f.source} />
            </header>
            <h3 className="hd-serif">{f.title}</h3>
            <p>{f.body}</p>
            <ul className="hd-flow-tools" aria-label="Uses">
              {f.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
