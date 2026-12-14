"use client"

import { Hand, Play, RotateCcw } from "lucide-react"
import { useCallback, useEffect, useRef, useState } from "react"

/*
 * A scripted walk-through of a real run. Every tool name below is an Aureole
 * MCP tool; the screen and tape show what the agent would see and log.
 */

type Step = {
  tool: string
  note: string
  url?: string
  page: string
  shell?: string
  /** The agent stops here until the visitor takes over and hands back. */
  needsHuman?: boolean
}

type Task = { id: string; label: string; steps: readonly Step[] }

const TASKS: readonly Task[] = [
  {
    id: "research",
    label: "Research a topic and save notes",
    steps: [
      {
        tool: "desktop_status",
        note: "desktop awake, tabs restored",
        url: "about:blank",
        page: "Desktop resumed. Yesterday's tabs and files are still here.",
      },
      {
        tool: "desktop_browser",
        note: "open search results",
        url: "duckduckgo.com/?q=mcp+servers",
        page: "Search results: 10 links about MCP servers.",
      },
      {
        tool: "desktop_browser",
        note: "read the top three pages",
        url: "modelcontextprotocol.io/docs",
        page: "Reading the spec. Pulling out what matters.",
      },
      {
        tool: "desktop_file",
        note: "write ~/notes/mcp.md",
        url: "modelcontextprotocol.io/docs",
        page: "Notes saved to the desktop's own disk.",
        shell: "$ wc -l ~/notes/mcp.md\n42 /home/agent/notes/mcp.md",
      },
    ],
  },
  {
    id: "dashboard",
    label: "Pull this week's numbers from a dashboard",
    steps: [
      {
        tool: "desktop_browser",
        note: "open the billing dashboard",
        url: "dashboard.example.com/login",
        page: "Sign-in page. The vault holds a saved login for this site.",
      },
      {
        tool: "desktop_secret",
        note: "fill login from vault, value hidden",
        url: "dashboard.example.com/login",
        page: "Email and password filled. The agent never saw them.",
      },
      {
        tool: "request_human",
        note: "2FA code needed, alert sent",
        url: "dashboard.example.com/2fa",
        page: "Enter the 6-digit code from your phone.",
        needsHuman: true,
      },
      {
        tool: "desktop_browser",
        note: "export weekly CSV",
        url: "dashboard.example.com/reports",
        page: "Report exported. Revenue up 12% week over week.",
      },
      {
        tool: "desktop_file",
        note: "link ~/Downloads/week.csv",
        url: "dashboard.example.com/reports",
        page: "The CSV is ready to download from your Files panel.",
        shell: "$ ls ~/Downloads\nweek.csv",
      },
    ],
  },
  {
    id: "build",
    label: "Run the test suite overnight",
    steps: [
      {
        tool: "desktop_snapshot",
        note: "save a checkpoint first",
        page: "Checkpoint saved. One click rewinds the whole machine.",
        shell: "$ checkpoint saved: before-tests",
      },
      {
        tool: "desktop_shell",
        note: "pnpm test",
        page: "Tests running inside the desktop, not on your laptop.",
        shell: "$ pnpm test\n✓ 212 passed  ✗ 1 failed",
      },
      {
        tool: "desktop_shell",
        note: "fix and rerun the failing test",
        page: "Patched one file and ran the suite again.",
        shell: "$ pnpm test\n✓ 213 passed",
      },
    ],
  },
]

type Phase = "idle" | "running" | "waiting" | "held" | "done"
type TapeRow = { at: string; who: "agent" | "you"; text: string }

const STEP_MS = 1500

function clock(start: number, offset: number) {
  const d = new Date(start + offset * 1000)
  return d.toISOString().slice(11, 19)
}

export function Demo() {
  const [taskId, setTaskId] = useState<string>(TASKS[0].id)
  const [stepIndex, setStepIndex] = useState(-1)
  const [phase, setPhase] = useState<Phase>("idle")
  const [tape, setTape] = useState<TapeRow[]>([])
  const startRef = useRef(Date.UTC(2026, 0, 1, 9, 14, 0))
  const tickRef = useRef(0)

  const task = TASKS.find((t) => t.id === taskId) ?? TASKS[0]
  const step = stepIndex >= 0 ? task.steps[stepIndex] : undefined

  const log = useCallback((who: TapeRow["who"], text: string) => {
    tickRef.current += 3
    const at = clock(startRef.current, tickRef.current)
    setTape((rows) => [...rows.slice(-7), { at, who, text }])
  }, [])

  const begin = useCallback((id: string) => {
    setTaskId(id)
    setTape([])
    tickRef.current = 0
    setStepIndex(-1)
    setPhase("running")
  }, [])

  // Advance one step at a time while the agent is in control.
  useEffect(() => {
    if (phase !== "running") return
    const timer = window.setTimeout(
      () => {
        const next = stepIndex + 1
        if (next >= task.steps.length) {
          setPhase("done")
          log("agent", "task finished")
          return
        }
        const s = task.steps[next]
        setStepIndex(next)
        log("agent", `${s.tool} · ${s.note}`)
        if (s.needsHuman) setPhase("waiting")
      },
      stepIndex < 0 ? 300 : STEP_MS
    )
    return () => window.clearTimeout(timer)
  }, [phase, stepIndex, task, log])

  const takeOver = () => {
    if (phase !== "running" && phase !== "waiting") return
    log("you", "took over · agent paused")
    setPhase("held")
  }

  const handBack = () => {
    if (phase !== "held") return
    log("you", step?.needsHuman ? "entered code · handed back" : "handed back")
    setPhase("running")
  }

  const status =
    phase === "idle"
      ? "Pick a task to start"
      : phase === "running"
        ? "Agent working"
        : phase === "waiting"
          ? "Agent asked for a hand"
          : phase === "held"
            ? "You have control"
            : "Done. The desktop keeps everything."

  return (
    <section className="hd-section hd-demo" id="try" aria-label="Try a run">
      <div className="hd-sec-head">
        <div>
          <p className="hd-kicker hd-eyebrow">Human control</p>
          <h2 className="hd-h2 hd-serif">
            Autonomy, with a human in the loop.
          </h2>
        </div>
        <p className="hd-p">
          Not every decision should be automated. Watch the agent on its live
          desktop and take over when a step needs a person: a sign-in, an
          approval, a judgment call. Try it below. Every action lands on the
          audit tape.
        </p>
      </div>

      <div className="hd-demo-frame">
        <div className="hd-demo-bar">
          <span className="hd-demo-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="hd-demo-title">aureole desktop · display :99</span>
          <span className="hd-demo-status" data-phase={phase} role="status">
            {status}
          </span>
        </div>

        <div className="hd-demo-body">
          <div className="hd-demo-tasks" role="group" aria-label="Tasks">
            <p className="hd-demo-label">Tasks</p>
            {TASKS.map((t) => (
              <button
                key={t.id}
                type="button"
                className="hd-demo-task"
                aria-pressed={t.id === taskId && phase !== "idle"}
                onClick={() => begin(t.id)}
              >
                <Play aria-hidden="true" />
                {t.label}
              </button>
            ))}
            <div className="hd-demo-controls">
              <button
                type="button"
                className="hd-demo-btn"
                data-tone={phase === "waiting" ? "alert" : undefined}
                disabled={phase !== "running" && phase !== "waiting"}
                onClick={takeOver}
              >
                <Hand aria-hidden="true" />
                Take over
              </button>
              <button
                type="button"
                className="hd-demo-btn"
                disabled={phase !== "held"}
                onClick={handBack}
              >
                Hand back
              </button>
              {phase === "done" && (
                <button
                  type="button"
                  className="hd-demo-btn"
                  onClick={() => begin(taskId)}
                >
                  <RotateCcw aria-hidden="true" />
                  Run again
                </button>
              )}
            </div>
          </div>

          <div className="hd-demo-screen" data-held={phase === "held"}>
            <div className="hd-demo-url">
              {step?.url ?? (step?.shell ? "terminal" : "about:blank")}
            </div>
            <div className="hd-demo-page">
              <p>
                {step?.page ??
                  "The desktop is idle. Choose a task on the left."}
              </p>
              {step?.needsHuman && (
                <div className="hd-demo-otp" aria-hidden={phase !== "held"}>
                  {phase === "held" ? "4 8 2 · 9 1 7" : "_ _ _ · _ _ _"}
                </div>
              )}
              {step?.shell && <pre className="hd-demo-shell">{step.shell}</pre>}
              {phase === "held" && (
                <p className="hd-demo-hint">
                  Your mouse and keyboard drive this screen. Hand back when
                  done.
                </p>
              )}
            </div>
          </div>

          <div className="hd-demo-tape">
            <p className="hd-demo-label">Audit tape</p>
            <ol aria-live="polite">
              {tape.length === 0 && (
                <li className="hd-demo-empty">No calls yet</li>
              )}
              {tape.map((r, i) => (
                <li key={`${r.at}-${i}`} data-who={r.who}>
                  <time>{r.at}</time>
                  <span>{r.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
