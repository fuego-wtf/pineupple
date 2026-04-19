import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F4F1EA",
        }}
      >
        <svg width="136" height="136" viewBox="0 0 64 64" fill="none">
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
      </div>
    ),
    {
      ...size,
    },
  );
}
