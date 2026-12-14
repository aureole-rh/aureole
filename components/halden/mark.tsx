import { MARK_H, MARK_PATH, MARK_TRANSFORM, MARK_W } from "@/lib/brand-mark"

/** Aureole monogram: an ornamental A drawn in ink. */
export function HaldenMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      className="hd-mark"
      width={size}
      height={(size * MARK_H) / MARK_W}
      viewBox={`0 0 ${MARK_W} ${MARK_H}`}
      fill="currentColor"
      aria-hidden="true"
    >
      <path transform={MARK_TRANSFORM} d={MARK_PATH} />
    </svg>
  )
}
