import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "ACJ Freight Forwarding — Premium Freight & Logistics Solutions";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #1A1A1A 0%, #2B2B2B 50%, #1A1A1A 100%)",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Gold accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, transparent, #C9A84C, transparent)",
          }}
        />

        {/* Logo circle */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "80px",
            height: "80px",
            borderRadius: "16px",
            background: "linear-gradient(135deg, #C9A84C, #B8942F)",
            marginBottom: "32px",
            boxShadow: "0 8px 32px rgba(201, 168, 76, 0.3)",
          }}
        >
          <span
            style={{
              color: "#FFFFFF",
              fontSize: "36px",
              fontWeight: 700,
            }}
          >
            ACJ
          </span>
        </div>

        {/* Company name */}
        <h1
          style={{
            color: "#FFFFFF",
            fontSize: "48px",
            fontWeight: 700,
            margin: "0 0 12px",
            letterSpacing: "-0.02em",
          }}
        >
          ACJ Freight Forwarding
        </h1>

        {/* Tagline */}
        <p
          style={{
            color: "#C9A84C",
            fontSize: "22px",
            fontWeight: 500,
            margin: 0,
            letterSpacing: "0.05em",
          }}
        >
          Your Cargo. Our Commitment.
        </p>

        {/* Services bar */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            marginTop: "40px",
            color: "#9B9590",
            fontSize: "15px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span>Sea Freight</span>
          <span style={{ color: "#C9A84C" }}>·</span>
          <span>Air Freight</span>
          <span style={{ color: "#C9A84C" }}>·</span>
          <span>Customs</span>
          <span style={{ color: "#C9A84C" }}>·</span>
          <span>Door-to-Door</span>
        </div>

        {/* Bottom gold line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "4px",
            background: "linear-gradient(90deg, transparent, #C9A84C, transparent)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
