import { HaldenMark } from "@/components/halden/mark"

export function Thesis() {
  return (
    <section
      className="hd-section hd-thesis"
      aria-label="A broader perspective"
    >
      <figure className="hd-thesis-plate">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/art/halden/desk.webp"
          srcSet="/art/halden/desk-1440.webp 1440w, /art/halden/desk.webp 2880w"
          sizes="(max-width: 860px) 200vw, 94vw"
          alt="A marble figure writing at a desk above the clouds, a gold halo behind it"
          width={2880}
          height={944}
          loading="lazy"
        />
        <blockquote className="hd-thesis-lead hd-serif" data-reveal>
          The next era of computing demands a different foundation.
        </blockquote>
      </figure>
      <div className="hd-thesis-body" data-reveal-group>
        <p className="hd-serif" data-reveal>
          From economic uncertainty to digital dependency, from more autonomous
          software to the long transition in cryptography, the systems we rely
          on are entering a period of deep change.
        </p>
        <p className="hd-serif" data-reveal>
          The answer is not to resist progress. It is to build the
          infrastructure that lets us work with it responsibly. As technology
          becomes more autonomous, human control must become more deliberate.
        </p>
        <p className="hd-thesis-sign" data-reveal>
          <HaldenMark size={30} />
          <span>
            The Aureole builders
            <small>A broader perspective</small>
          </span>
        </p>
      </div>
    </section>
  )
}
