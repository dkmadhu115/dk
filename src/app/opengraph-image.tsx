import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #4f2fd6 0%, #7c3aed 50%, #0891b2 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.85, marginBottom: 12 }}>
          {siteConfig.name}
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.05 }}>
          70+ Free Online Calculators
        </div>
        <div style={{ fontSize: 34, opacity: 0.85, marginTop: 24, maxWidth: 900 }}>
          Finance · Health · Education · Engineering · Math · & more
        </div>
      </div>
    ),
    { ...size },
  );
}
