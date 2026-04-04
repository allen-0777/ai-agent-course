import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "AI Agent 實戰：從零打造你的第一個 AI 產品｜wowscly";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0a0a0a 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          padding: "60px",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(109,40,217,0.3)",
            border: "1px solid rgba(139,92,246,0.4)",
            color: "#c4b5fd",
            fontSize: "18px",
            padding: "8px 20px",
            borderRadius: "100px",
            marginBottom: "32px",
          }}
        >
          🤖 早鳥預購開放中 · NT$4,900
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: "64px",
            fontWeight: 900,
            color: "white",
            textAlign: "center",
            lineHeight: 1.2,
            marginBottom: "24px",
          }}
        >
          AI Agent 實戰
        </div>
        <div
          style={{
            fontSize: "48px",
            fontWeight: 900,
            background: "linear-gradient(135deg, #a78bfa, #60a5fa)",
            backgroundClip: "text",
            color: "transparent",
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          從零打造你的第一個 AI 產品
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: "24px",
            color: "#9ca3af",
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          不需要程式底子 · n8n + Claude API · 學完直接交付
        </div>

        {/* Features */}
        <div style={{ display: "flex", gap: "32px" }}>
          {["5 大模組 25+ 節課", "終身存取", "直接問講師"].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                color: "#d1d5db",
                fontSize: "18px",
              }}
            >
              <span style={{ color: "#a78bfa" }}>✓</span>
              {item}
            </div>
          ))}
        </div>

        {/* Brand */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "60px",
            color: "#6b7280",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          wowscly
        </div>
      </div>
    ),
    { ...size }
  );
}
