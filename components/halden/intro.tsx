import Link from "next/link"

import { CLIENTS, ClientGlyph } from "@/components/halden/clients"

export function Intro() {
  return (
    <div className="hd-strip" aria-label="MCP clients with setup guides">
      <p className="hd-strip-label">
        Works with
        <span>{CLIENTS.length} MCP clients</span>
      </p>
      <div className="hd-strip-window">
        <div className="hd-strip-track">
          {[0, 1, 2].map((copyIndex) =>
            CLIENTS.map((c) => (
              <Link
                key={`${copyIndex}-${c.id}`}
                href={`/docs#${c.id}`}
                className="hd-cell"
                data-style={c.style}
                aria-hidden={copyIndex > 0}
                tabIndex={copyIndex > 0 ? -1 : 0}
              >
                <ClientGlyph client={c} />
                {c.label}
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
