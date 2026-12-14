import { CopySnippet } from "@/components/marketing/copy-snippet"
import { mcpClientGuides } from "@/lib/mcp-clients"
import { mcpUrl, pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  title: "Docs",
  description:
    "Connect Claude, Codex, ChatGPT, Gemini, Cursor, Grok, Hermes, VS Code or Windsurf to your Aureole desktop over OAuth.",
  path: "/docs",
})

export default function DocsPage() {
  const endpoint = mcpUrl()
  const guides = mcpClientGuides(endpoint)

  return (
    <section className="hd-section" style={{ paddingBottom: 96 }}>
      <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav
            aria-label="Clients"
            className="sticky top-28 flex flex-col border-t border-[var(--hairline)]"
          >
            {guides.map((g) => (
              <a
                key={g.id}
                href={`#${g.id}`}
                className="flex items-baseline justify-between border-b border-[var(--hairline)] py-2.5 text-[14.5px] text-[var(--fg-muted)] transition-colors hover:text-[var(--accent-blue)]"
              >
                {g.name}
                <span className="text-[12px]">{g.lab}</span>
              </a>
            ))}
          </nav>
        </aside>

        <div style={{ maxWidth: 780 }}>
          <h1 className="hd-h2 hd-serif">Connect an agent to your desktop</h1>
          <p className="hd-p" style={{ marginTop: 18, maxWidth: "36em" }}>
            Point a client at this address. When it asks you to sign in, approve
            the request in your browser. You never paste an API key.
          </p>

          <div className="mt-8">
            <CopySnippet filename="MCP address" code={endpoint} />
          </div>
          <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--fg-muted)]">
            OAuth metadata is published at{" "}
            <code className="font-mono text-[13px] text-[var(--fg-ink)]">
              /.well-known/oauth-protected-resource
            </code>{" "}
            and{" "}
            <code className="font-mono text-[13px] text-[var(--fg-ink)]">
              /.well-known/oauth-authorization-server
            </code>
            . A CLI on your machine can use the address above. Claude Desktop
            connectors and ChatGPT on the web call the server from their own
            cloud, so the address has to be public HTTPS on port 443.
          </p>

          <div className="mt-14 border-t border-[var(--hairline)]">
            {guides.map((guide) => (
              <article
                key={guide.id}
                id={guide.id}
                className="scroll-mt-28 border-b border-[var(--hairline)] py-10"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="hd-serif text-[30px] leading-none tracking-[-0.03em] text-[var(--fg-ink)]">
                    {guide.name}
                  </h2>
                  <a
                    href={guide.docsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[var(--accent-blue)] underline-offset-4 hover:underline"
                  >
                    {guide.lab} docs
                  </a>
                </div>
                <p className="mt-4 text-[15.5px] leading-relaxed text-[var(--fg-muted)]">
                  {guide.summary}
                </p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-[15.5px] leading-relaxed text-[var(--fg-ink)]">
                  {guide.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <div className="mt-5 space-y-3">
                  {guide.snippets.map((snippet) => (
                    <CopySnippet
                      key={snippet.filename}
                      filename={snippet.filename}
                      code={snippet.code}
                    />
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
