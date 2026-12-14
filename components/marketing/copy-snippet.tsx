"use client"

import { Check, Copy } from "lucide-react"
import { useState } from "react"

export function CopySnippet({
  filename,
  code,
}: {
  filename: string
  code: string
}) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="overflow-hidden border border-[var(--hairline)] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-[var(--hairline)] px-4 py-2.5">
        <span className="truncate text-[13px] text-[var(--fg-muted)]">
          {filename}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 bg-[var(--bg-chrome)] px-2.5 py-1 text-[13px] font-medium text-[var(--fg-ink)] transition-colors hover:bg-[var(--accent-blue)] hover:text-white"
        >
          {copied ? (
            <Check className="size-3 text-[#28c840]" aria-hidden />
          ) : (
            <Copy className="size-3" aria-hidden />
          )}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-4 font-mono text-[13px] leading-relaxed text-[var(--fg-ink)]">
        <code>{code}</code>
      </pre>
    </div>
  )
}
