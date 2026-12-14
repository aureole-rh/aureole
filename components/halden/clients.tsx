import { agentMarkPaths } from "@/components/marketing/agent-mark-paths"

export type Client = {
  id: string
  label: string
  path?: string
  src?: string
  style: string
}

/** MCP clients the docs page has setup steps for. */
export const CLIENTS: readonly Client[] = [
  {
    id: "claude-code",
    label: "Claude Code",
    path: agentMarkPaths.claudecode,
    style: "semi",
  },
  {
    id: "claude-desktop",
    label: "Claude Desktop",
    path: agentMarkPaths.claude,
    style: "light",
  },
  { id: "codex", label: "Codex", path: agentMarkPaths.openai, style: "serif" },
  {
    id: "chatgpt-desktop",
    label: "ChatGPT",
    path: agentMarkPaths.openai,
    style: "light",
  },
  {
    id: "gemini-cli",
    label: "Gemini CLI",
    path: agentMarkPaths.gemini,
    style: "caps",
  },
  { id: "cursor", label: "Cursor", path: agentMarkPaths.cursor, style: "semi" },
  { id: "grok", label: "Grok", path: agentMarkPaths.x, style: "caps" },
  {
    id: "vscode",
    label: "VS Code Copilot",
    path: agentMarkPaths.copilot,
    style: "serif",
  },
  {
    id: "windsurf",
    label: "Windsurf",
    path: agentMarkPaths.windsurf,
    style: "light",
  },
  {
    id: "hermes",
    label: "Hermes Agent",
    src: "/brands/hermes-agent.svg",
    style: "semi",
  },
]

export function ClientGlyph({ client }: { client: Client }) {
  if (client.src) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={client.src} alt="" />
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={client.path} />
    </svg>
  )
}
