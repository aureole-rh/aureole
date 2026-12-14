import { Lines } from "@/components/halden/reveal"

const LIMITS = [
  {
    n: "01",
    title: "Fragile sessions",
    body: "Work tied to a local device or a temporary browser session is easily interrupted. When the environment disappears, continuity goes with it.",
  },
  {
    n: "02",
    title: "Undefined access",
    body: "Agents increasingly work inside sensitive services. Without clear boundaries and oversight, automation brings new security responsibilities.",
  },
  {
    n: "03",
    title: "Limited visibility",
    body: "Delegating work should not mean losing sight of it. Autonomous execution needs transparency and a way to intervene.",
  },
] as const

/* 03 — the infrastructure limits Aureole answers. */
export function Problem() {
  return (
    <section
      className="hd-section hd-problem"
      aria-label="Three limitations of the way we work today"
    >
      <div className="hd-sec-head">
        <h2 className="hd-h2 hd-serif" data-lines>
          <Lines lines={["Three limitations of", "the way we work today."]} />
        </h2>
        <p className="hd-p" data-reveal>
          These are infrastructure problems. They grow as agents take on more of
          the work.
        </p>
      </div>
      <div className="hd-limits" data-reveal-group>
        {LIMITS.map((l) => (
          <article key={l.n} className="hd-limit" data-reveal>
            <span className="hd-limit-n">{l.n}</span>
            <h3 className="hd-serif">{l.title}</h3>
            <p>{l.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
