import { ImageResponse } from "next/og";

export const alt = "ReportPilot: monthly client reports for web agencies, drafted before you start work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The social sharing card: flat background, the hero promise, the one action. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#ffffff", color: "#0a0a0a" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "#1d4a3c" }} />
          <div style={{ fontSize: 32, fontWeight: 600 }}>ReportPilot</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1, letterSpacing: -2, maxWidth: 960 }}>Monthly client reports for web agencies</div>
          <div style={{ fontSize: 32, color: "#3f3f46", maxWidth: 900 }}>Search, speed and uptime, written up in plain English and drafted as your branded PDF.</div>
        </div>
        <div style={{ display: "flex", alignSelf: "flex-start", padding: "16px 24px", borderRadius: 16, background: "#1d4a3c", color: "#ffffff", fontSize: 28, fontWeight: 600 }}>
          Open the live demo
        </div>
      </div>
    ),
    size,
  );
}
