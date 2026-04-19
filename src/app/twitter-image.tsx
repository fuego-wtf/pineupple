import { ImageResponse } from "next/og";

export const alt = "Pineupple — private reflection partner";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function PineIcon({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <rect x="2" y="2" width="60" height="60" rx="14" fill="#F4F1EA" />
      <rect x="2" y="2" width="60" height="60" rx="14" stroke="#D6CFBF" />
      <g stroke="#E8462C" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 20V11" />
        <path d="M32 20L27.4 13.2" />
        <path d="M32 20L36.6 13.2" />
        <path d="M32 20L23.8 16.2" />
        <path d="M32 20L40.2 16.2" />
      </g>
      <ellipse cx="32" cy="37.6" rx="13.2" ry="17.4" stroke="#14151A" />
      <g stroke="#14151A" opacity="0.85" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.8 31.8L32 41.2L44.2 31.8" />
        <path d="M19.8 42.9L32 52.3L44.2 42.9" />
      </g>
    </svg>
  );
}

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#efebe3",
          color: "#12131a",
          fontFamily: "Georgia, serif",
          padding: "54px",
        }}
      >
        <div
          style={{
            width: "100%",
            border: "1px solid #d6cfbf",
            borderRadius: "22px",
            background: "#f4f1ea",
            padding: "42px 46px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: "ui-monospace, Menlo, monospace",
                fontSize: 20,
                textTransform: "uppercase",
                color: "#68635b",
                letterSpacing: "0.1em",
              }}
            >
              <PineIcon />
              Pineupple
            </div>
            <div
              style={{
                fontFamily: "ui-monospace, Menlo, monospace",
                fontSize: 18,
                color: "#68635b",
                textTransform: "uppercase",
                letterSpacing: "0.1em",
              }}
            >
              private by design
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ fontSize: 56, lineHeight: 0.98, letterSpacing: "-0.03em", maxWidth: 760 }}>
              The conversation you can&apos;t have alone.
            </div>
            <div
              style={{
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
                fontSize: 24,
                lineHeight: 1.34,
                color: "#4d4942",
                maxWidth: 760,
              }}
            >
              Quiet, encrypted reflection for real inner work.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: "ui-monospace, Menlo, monospace",
              fontSize: 19,
              color: "#7a756b",
              letterSpacing: "0.07em",
              textTransform: "uppercase",
            }}
          >
            <span>pineupple.com</span>
            <span>No ads. Ever.</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
