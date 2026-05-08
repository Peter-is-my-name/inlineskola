import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Inlineškola.cz – Nauč se bruslit jako profík";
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
          alignItems: "flex-start",
          justifyContent: "center",
          background: "hsl(60 60% 98%)",
          padding: "80px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background blob */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "hsl(45 91% 61% / 0.2)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -60,
            left: -60,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "hsl(210 68% 57% / 0.1)",
          }}
        />
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <span style={{ fontSize: 36, fontWeight: 900, color: "#1A1A1A" }}>
            Inline
          </span>
          <span style={{ fontSize: 36, fontWeight: 900, color: "hsl(45 91% 45%)" }}>
            škola
          </span>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "hsl(45 91% 61%)",
              marginLeft: 6,
              marginBottom: 4,
            }}
          />
        </div>
        {/* Emoji */}
        <div style={{ fontSize: 72, marginBottom: 24 }}>🛼</div>
        {/* Headline */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: "#1A1A1A",
            lineHeight: 1.1,
            maxWidth: 700,
            marginBottom: 20,
          }}
        >
          Nauč se bruslit{" "}
          <span
            style={{
              background: "linear-gradient(transparent 55%, hsl(45 91% 61% / 0.45) 55%)",
            }}
          >
            jako profík
          </span>
        </div>
        {/* Subtext */}
        <div style={{ fontSize: 24, color: "#6B6B6B", maxWidth: 600 }}>
          Kurzy inline a ledního bruslení, tábory, kroužky a další sporty pro děti i dospělé v Praze od roku 2012.
        </div>
        {/* Domain badge */}
        <div
          style={{
            position: "absolute",
            bottom: 40,
            right: 80,
            background: "hsl(45 91% 61%)",
            color: "#1A1A1A",
            fontWeight: 700,
            fontSize: 20,
            padding: "8px 20px",
            borderRadius: 40,
          }}
        >
          inlineskola.cz
        </div>
      </div>
    ),
    size
  );
}
