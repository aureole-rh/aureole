"use client"

import { useState } from "react"

import { Lines } from "@/components/halden/reveal"
import { ContractAddressChip } from "@/components/marketing/contract-address-chip"
import { BRAND } from "@/lib/brand"

const TOOLS = [
  "desktop_browser",
  "desktop_ui",
  "desktop_shell",
  "desktop_file",
  "desktop_snapshot",
  "desktop_screenshot",
  "desktop_click",
  "desktop_type",
  "desktop_status",
  "request_human",
  "check_human_status",
  "submit_code",
]

export function Connect({
  endpoint,
  snippet,
}: {
  endpoint: string
  snippet: string
}) {
  const tabs = [
    {
      id: "json",
      label: "mcp.json",
      code: snippet,
      note: "Works in Cursor and most MCP clients.",
    },
    {
      id: "claude",
      label: "Claude Code",
      code: `claude mcp add --transport http aureole ${endpoint}`,
      note: "Then run /mcp in Claude Code and sign in.",
    },
    {
      id: "codex",
      label: "Codex",
      code: `codex mcp add aureole --url ${endpoint}\ncodex mcp login aureole`,
      note: "Codex opens the browser sign-in for you.",
    },
    {
      id: "gemini",
      label: "Gemini CLI",
      code: `gemini mcp add --transport http aureole ${endpoint}`,
      note: "The CLI opens a browser on first use.",
    },
  ]
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const tab = tabs[active]

  async function copy() {
    try {
      await navigator.clipboard.writeText(tab.code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="connect" className="hd-section" aria-label="Connect an agent">
      <div className="hd-connect-grid" data-reveal-group>
        <div>
          <h2 className="hd-h2 hd-serif" data-lines>
            <Lines lines={["Connect an agent", "in one line"]} />
          </h2>
          <p className="hd-p" style={{ marginTop: 20 }} data-reveal>
            Every client talks to the same address. Sign-in happens in your
            browser, so no key ever sits in a config file.
          </p>
          <ol className="hd-steps">
            <li className="hd-step" data-reveal>
              <em>1</em>
              <div>
                <b>Add the address to your client</b>
                <span>Paste the snippet, or run the one-line command.</span>
              </div>
            </li>
            <li className="hd-step" data-reveal>
              <em>2</em>
              <div>
                <b>Approve the sign-in</b>
                <span>Your browser opens once. Nothing to paste back.</span>
              </div>
            </li>
            <li className="hd-step" data-reveal>
              <em>3</em>
              <div>
                <b>Ask for real work</b>
                <span>Your desktop boots or resumes on the first call.</span>
              </div>
            </li>
          </ol>
        </div>

        <div data-reveal>
          <div className="hd-codecard">
            <div className="hd-codetabs" role="tablist" aria-label="Client">
              {tabs.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => {
                    setActive(i)
                    setCopied(false)
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="hd-codebody" role="tabpanel">
              <pre>
                <code>{tab.code}</code>
              </pre>
              <button type="button" className="hd-copy" onClick={copy}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            <p className="hd-codenote">
              {tab.note} Other clients are in the{" "}
              <a
                className="hd-link"
                href="/docs"
                style={{ color: "var(--accent-blue)" }}
              >
                setup guides
              </a>
              .
            </p>
          </div>
          <p className="hd-kicker" style={{ marginTop: 26 }}>
            Tools your agent gets through that address
          </p>
          <div className="hd-tools">
            {TOOLS.map((t) => (
              <code key={t}>{t}</code>
            ))}
          </div>
          <p className="hd-kicker" style={{ marginTop: 26 }}>
            {BRAND.ticker} on {BRAND.chain}
          </p>
          <div style={{ marginTop: 10 }}>
            <ContractAddressChip />
          </div>
        </div>
      </div>
    </section>
  )
}
