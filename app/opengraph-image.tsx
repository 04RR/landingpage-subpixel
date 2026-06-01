import { ImageResponse } from "next/og";

export const alt = "SubpixelAI — Measured risk from orbit";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satellite/orbit mark, inlined as a data-URI SVG.
const MARK = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32' width='72' height='72'>
  <rect x='0.5' y='0.5' width='31' height='31' rx='7' fill='none' stroke='#2E3C57' stroke-width='1'/>
  <circle cx='16' cy='16' r='9.5' fill='none' stroke='#3DD6E8' stroke-opacity='0.65' stroke-width='1.4'/>
  <circle cx='16' cy='16' r='5' fill='none' stroke='#3DD6E8' stroke-opacity='0.35' stroke-width='1.2'/>
  <line x1='16' y1='16' x2='25' y2='7' stroke='#3DD6E8' stroke-width='1.8' stroke-linecap='round'/>
  <circle cx='16' cy='16' r='2' fill='#3DD6E8'/>
  <circle cx='25' cy='7' r='1.6' fill='#5FE3F2'/>
</svg>`;
const MARK_URI = `data:image/svg+xml;utf8,${encodeURIComponent(MARK)}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#05060A",
          position: "relative",
          backgroundImage:
            "radial-gradient(circle at 82% 14%, rgba(61,214,232,0.18) 0%, rgba(5,6,10,0) 55%), radial-gradient(circle at 12% 92%, rgba(45,111,214,0.16) 0%, rgba(5,6,10,0) 55%)",
          color: "#EAF2FF",
          fontFamily: "sans-serif",
        }}
      >
        {/* coordinate-grid overlay */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(34,45,66,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,45,66,0.45) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* top row — telemetry */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 18,
            letterSpacing: 4,
            color: "#5A6880",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 10,
                backgroundColor: "#3DD6E8",
                boxShadow: "0 0 12px 2px rgba(61,214,232,0.7)",
              }}
            />
            <span>SENTINEL-1 · VV/VH · 12-DAY REVISIT</span>
          </div>
          <span>θ 39.4° · γ 0.84</span>
        </div>

        {/* center — headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 20,
              letterSpacing: 5,
              color: "#8A99B3",
              marginBottom: 22,
            }}
          >
            <div style={{ width: 36, height: 1, backgroundColor: "#2E3C57" }} />
            EARTH-OBSERVATION RISK INTELLIGENCE
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.02,
              letterSpacing: -2,
            }}
          >
            Measure risk from orbit.
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 880,
              marginTop: 26,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#8A99B3",
            }}
          >
            Satellite + street-level imagery, turned into auditable risk
            signals — measured, not attested.
          </div>
        </div>

        {/* bottom row — wordmark + domain */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #222D42",
            paddingTop: 26,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARK_URI} width={72} height={72} alt="" />
            <div style={{ display: "flex", fontSize: 38, fontWeight: 600 }}>
              <span style={{ color: "#EAF2FF" }}>Sub</span>
              <span style={{ color: "#3DD6E8" }}>pixel</span>
              <span style={{ color: "#EAF2FF" }}>AI</span>
            </div>
          </div>
          <span style={{ fontSize: 22, letterSpacing: 3, color: "#5A6880" }}>
            getsubpixel.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
