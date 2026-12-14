import { Lines } from "@/components/halden/reveal"

/* 02 — the shift: why agents now need infrastructure, stated plainly. */
export function Shift() {
  return (
    <section
      id="shift"
      className="hd-section hd-shift"
      aria-label="The changing nature of work"
    >
      <p className="hd-kicker hd-eyebrow" data-reveal>
        The changing nature of work
      </p>
      <h2 className="hd-h2 hd-serif hd-shift-h" data-lines>
        <Lines
          lines={[
            "AI is learning to do more.",
            "The way we work with it must evolve.",
          ]}
        />
      </h2>
      <div className="hd-shift-body" data-reveal-group>
        <p data-reveal>
          AI agents are moving beyond conversation and into execution. They
          browse, interact, process information and carry out increasingly
          complex digital tasks.
        </p>
        <p data-reveal>
          Capability alone is not enough. As agents become more autonomous, they
          need a dedicated place to work, clearly defined access and meaningful
          human oversight.
        </p>
        <p className="hd-shift-coda hd-serif" data-reveal>
          The next generation of digital work needs more than intelligent
          software. It needs infrastructure.
        </p>
      </div>
    </section>
  )
}
