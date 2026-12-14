import { MARK_H, MARK_PATH, MARK_TRANSFORM, MARK_W } from "@/lib/brand-mark"

export const ogSize = {
  width: 1200,
  height: 630,
}

export const ogContentType = "image/png"

export function OgCard({ endpoint }: { endpoint: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        color: "#14161C",
        padding: "64px 72px",
        border: "10px solid #BDBDBD",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <svg
          width={64}
          height={(64 * MARK_H) / MARK_W}
          viewBox={`0 0 ${MARK_W} ${MARK_H}`}
          fill="#14161C"
        >
          <path transform={MARK_TRANSFORM} d={MARK_PATH} />
        </svg>
        <div
          style={{
            display: "flex",
            fontSize: "40px",
            fontWeight: 500,
            letterSpacing: "-0.03em",
          }}
        >
          Aureole
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            display: "flex",
            fontSize: "70px",
            lineHeight: 1,
            letterSpacing: "-0.04em",
            maxWidth: "980px",
          }}
        >
          A cloud desktop that keeps your agent&apos;s place
        </div>
        <div style={{ display: "flex", fontSize: "28px", color: "#7B7F8A" }}>
          One MCP address. Watch it live, step in anytime.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          alignSelf: "flex-start",
          backgroundColor: "#2B8BF2",
          padding: "16px 24px",
          fontSize: "26px",
          color: "#FFFFFF",
        }}
      >
        {endpoint}
      </div>
    </div>
  )
}

export function MarkIcon({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage:
          "linear-gradient(160deg, #5ea8f2 0%, #2b8bf2 55%, #1f6fd0 100%)",
      }}
    >
      <svg
        width={size * 0.72}
        height={(size * 0.72 * MARK_H) / MARK_W}
        viewBox={`0 0 ${MARK_W} ${MARK_H}`}
        fill="#FFFFFF"
      >
        <path transform={MARK_TRANSFORM} d={MARK_PATH} />
      </svg>
    </div>
  )
}
