import { ImageResponse } from "next/og";

export const shareSize = { width: 1200, height: 630 };

/**
 * The image shown when a link to the site is shared. Same dark paper and
 * ink as the site; the accent bar takes the project's colour.
 */
export function shareCard({ kicker, title, line, accent }: { kicker: string; title: string; line: string; accent: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#15181c",
          color: "#ebe9e2",
          padding: "72px 80px",
          borderLeft: `24px solid ${accent}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 12,
              background: "#ebe9e2",
              color: "#15181c",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            BW
          </div>
          <div style={{ fontSize: 30, color: "#a3a8a2", letterSpacing: 2, textTransform: "uppercase" }}>{kicker}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1 }}>{title}</div>
          <div style={{ fontSize: 40, color: "#a3a8a2", lineHeight: 1.3, maxWidth: 980 }}>{line}</div>
        </div>
      </div>
    ),
    shareSize,
  );
}
