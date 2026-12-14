import { Lines } from "@/components/halden/reveal"
import { DESKTOP_IDLE_MINUTES } from "@/lib/desktop-idle"

const FAQ = [
  {
    q: "What is Aureole?",
    a: "A dedicated Linux desktop in the cloud for your AI agent: X11, headed Chrome, a terminal and a durable /home. Your agent drives it through one signed-in MCP address, and you watch it live in your browser over VNC.",
  },
  {
    q: "Is my desktop private?",
    a: "Yes. Each person gets an isolated microVM with its own disk, browser profile and network session. Nothing touches your laptop, and you can pause, checkpoint or wipe the desktop at any time.",
  },
  {
    q: "What happens when the desktop is idle?",
    a: `After ${DESKTOP_IDLE_MINUTES} quiet minutes it pauses instead of resetting. Open tabs, cookies, signed-in sessions, terminal state and files in /home are all there when it resumes.`,
  },
  {
    q: "Which AI clients work with it?",
    a: "Any MCP client: Claude Code, Claude Desktop, Codex, ChatGPT, Gemini CLI, Cursor, Grok, Hermes Agent, VS Code Copilot and Windsurf all have setup guides. Copy one URL and approve the sign-in.",
  },
  {
    q: "How does taking over work?",
    a: "Open your desktop in any browser tab to see the screen in real time. When the agent meets a 2FA prompt, a captcha or a delicate edit, choose Take over. Agent actions wait while you drive, then you hand control back.",
  },
  {
    q: "How is this different from running an agent on my laptop?",
    a: "On your laptop the agent fights you for the mouse, can reach your SSH keys and personal files, and stops when the lid closes. Here it works on its own always-on machine.",
  },
  {
    q: "Is it free? What if I reach the daily limit?",
    a: `Free gives you one desktop (${DESKTOP_IDLE_MINUTES}-minute idle pause), 300 MCP tool calls a day, three checkpoints and the live view, with no card. At the limit your desktop and files stay as they are until the counter resets at midnight UTC.`,
  },
  {
    q: "Are paid plans coming?",
    a: "Yes. Personal and Team are coming soon, and their prices will be announced then, with more calls, more checkpoints and shared handoff. Until then every account runs on Free.",
  },
] as const

export function Faq() {
  return (
    <section id="faq" className="hd-section" aria-label="Questions">
      <div className="hd-faq">
        <div>
          <h2 className="hd-h2 hd-serif" data-lines>
            <Lines lines={["Questions,", "answered plainly"]} />
          </h2>
          <p className="hd-p" style={{ marginTop: 18 }} data-reveal>
            Isolation, idle pauses, takeover and plans.
          </p>
        </div>
        <div data-reveal-group>
          {FAQ.map((f) => (
            <details key={f.q} data-reveal>
              <summary>
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
