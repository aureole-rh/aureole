"use client"

import { useEffect, useState } from "react"

import { BRAND } from "@/lib/brand"
import { TOKEN_CONTRACT_ADDRESS } from "@/lib/token"

function shortContractAddress(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-5)}`
}

export function ContractAddressChip({ full = false }: { full?: boolean }) {
  const [copied, setCopied] = useState(false)
  const [ca, setCa] = useState(TOKEN_CONTRACT_ADDRESS)

  useEffect(() => {
    let live = true
    fetch("/token.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { ca?: string | null } | null) => {
        if (live && j?.ca) setCa(j.ca)
      })
      .catch(() => {})
    return () => {
      live = false
    }
  }, [])

  async function copy() {
    if (!ca) return
    try {
      await navigator.clipboard.writeText(ca)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="inline-flex h-11 max-w-full items-stretch overflow-hidden rounded-full border border-[var(--border-subtle)] bg-[var(--bg-chrome)]">
      <span className="flex items-center border-r border-[var(--border-subtle)] pl-4 pr-3 text-[13px] font-medium text-[var(--fg-muted)]">
        CA
      </span>
      {ca ? (
        <>
          <span className="flex min-w-0 items-center px-3 font-mono text-[12.5px] text-[var(--fg-ink)]">
            {full ? (
              <span className="break-all">{ca}</span>
            ) : (
              <>
                <span className="sm:hidden">{shortContractAddress(ca)}</span>
                <span className="hidden sm:inline">{ca}</span>
              </>
            )}
          </span>
          <button
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy contract address"}
            className="border-l border-[var(--border-subtle)] px-4 text-[13.5px] font-medium text-[var(--fg-ink)] transition-colors hover:bg-[var(--bg-chrome)] hover:text-[var(--accent-blue)]"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </>
      ) : (
        <span className="flex items-center pl-3 pr-4 text-[13.5px] text-[var(--fg-muted)]">
          {BRAND.ticker} address posts here at launch
        </span>
      )}
    </div>
  )
}
