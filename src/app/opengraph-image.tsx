import { ImageResponse } from "next/og";

export const alt = "Pineupple — private reflection partner";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function PineIcon({ size = 52 }: { size?: number }) {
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

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f0ede6",
          color: "#14151a",
          fontFamily: "Georgia, serif",
          padding: "44px",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            border: "1px solid #d8d2c3",
            borderRadius: "26px",
            background: "#f4f1ea",
            padding: "48px",
            display: "flex",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "radial-gradient(circle, rgba(20,21,26,0.14) 1px, transparent 1.2px), linear-gradient(90deg, transparent 0 62%, rgba(20,21,26,0.05) 62% 62.1%, transparent 62.1%)",
              backgroundSize: "18px 18px, 100% 100%",
              opacity: 0.12,
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", width: 600, zIndex: 1 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                fontFamily: "ui-monospace, Menlo, monospace",
                fontSize: 20,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#66635c",
              }}
            >
              <PineIcon size={36} />
              Pineupple
            </div>

            <div
              style={{
                marginTop: "34px",
                fontSize: 72,
                lineHeight: 0.98,
                letterSpacing: "-0.03em",
                maxWidth: 560,
              }}
            >
              A quiet thread.
            </div>

            <div
              style={{
                marginTop: "20px",
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
                fontSize: 26,
                lineHeight: 1.32,
                color: "#4a4741",
                maxWidth: 520,
              }}
            >
              Talk to the person you&apos;re becoming.
            </div>
          </div>

          <div
            style={{
              marginLeft: "auto",
              alignSelf: "flex-end",
              width: 360,
              borderRadius: "20px",
              border: "1px solid #b8b1a2",
              background: "#f8f5ee",
              padding: "18px 20px 16px",
              zIndex: 1,
              boxShadow: "0 16px 28px rgba(17,18,20,0.14)",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: "ui-monospace, Menlo, monospace",
                fontSize: 14,
                color: "#69665f",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              <span>session 0412</span>
              <span>private</span>
            </div>
            <div style={{ fontSize: 58, lineHeight: 0.95, letterSpacing: "-0.03em" }}>A quiet thread.</div>
            <div
              style={{
                fontFamily: "ui-sans-serif, system-ui, sans-serif",
                fontSize: 22,
                lineHeight: 1.35,
                color: "#4f4b44",
              }}
            >
              A place to write the sentence you almost said.
            </div>
            <div style={{ display: "flex", gap: 6 }}>
              {Array.from({ length: 16 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: 16,
                    height: 10,
                    borderRadius: 2,
                    background: i === 5 || i === 11 ? "#df8d7e" : "#b8b2a4",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
