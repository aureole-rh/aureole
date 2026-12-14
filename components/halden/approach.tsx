import { Lines } from "@/components/halden/reveal"

const PRINCIPLES = [
  {
    title: "A dedicated environment",
    body: "Each person gets one cloud desktop with its own browser, terminal and disk, separate from the laptop on their desk.",
  },
  {
    title: "Persistent working sessions",
    body: "Files, tabs and sign-ins stay with the machine. When it goes quiet it pauses, and it resumes where it stopped.",
  },
  {
    title: "Observable execution",
    body: "Every tool call is recorded, and the live screen can be watched from any browser tab.",
  },
  {
    title: "Human intervention",
    body: "When judgment is needed, control returns to you. You finish the step, then hand it back.",
  },
] as const

/* 04 — the answer to the three limitations above. */
export function Approach() {
  return (
    <section
      className="hd-section hd-approach"
      aria-label="An environment built for agents"
    >
      <div className="hd-sec-head">
        <div>
          <p className="hd-kicker hd-eyebrow" data-reveal>
            An environment built for agents
          </p>
          <h2 className="hd-h2 hd-serif" data-lines>
            <Lines lines={["Give autonomy", "a place to exist."]} />
          </h2>
        </div>
        <p className="hd-p" data-reveal>
          Aureole gives each user a persistent cloud desktop where AI agents
          carry out digital work apart from the user&rsquo;s own device. Files
          stay in the environment. Sessions can be resumed. Activity can be
          observed. And when human judgment is needed, control returns to you.
        </p>
      </div>
      <ul className="hd-principles" data-reveal-group>
        {PRINCIPLES.map((p) => (
          <li key={p.title} data-reveal>
            <h3 className="hd-serif">{p.title}</h3>
            <p>{p.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
