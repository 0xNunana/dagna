import { ImageResponse } from "next/og";

import { site } from "@/lib/site";
import { loadBrandFonts, loadOgPortrait } from "@/lib/og-assets";

export const alt =
  "Dagna Holdbrook — Brand Strategy & Communications. Communication is strategy made human.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [fonts, portrait] = await Promise.all([loadBrandFonts(), loadOgPortrait()]);
  const { accent, ice, ink, paper } = site.colors;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: paper }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 720,
            padding: "56px 60px",
            color: ink,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontFamily: "Space Grotesk",
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: "-0.03em",
            }}
          >
            Dagna
            <span style={{ fontWeight: 400, marginLeft: 8 }}>Holdbrook</span>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 10,
                background: accent,
                marginLeft: 6,
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Bodoni Moda" }}>
            <div style={{ fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.055em" }}>
              Communication
            </div>
            <div style={{ fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.055em" }}>
              is strategy
            </div>
            <div
              style={{
                fontSize: 86,
                lineHeight: 0.98,
                letterSpacing: "-0.05em",
                fontStyle: "italic",
                color: accent,
              }}
            >
              made human.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              fontFamily: "Space Grotesk",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#5B4C55",
            }}
          >
            Brand strategy · Communications · Copywriting
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", width: 480, background: ice }}>
          <img src={portrait} width={480} height={516} alt="" style={{ objectFit: "cover" }} />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              flex: 1,
              padding: "0 24px",
              color: accent,
              fontFamily: "Space Grotesk",
              borderBottom: `8px solid ${accent}`,
            }}
          >
            <div style={{ fontSize: 24, fontWeight: 700 }}>Clarity. Connection. Trust.</div>
            <div style={{ fontSize: 17 }}>
              {`${site.location.city}, ${site.location.country}`}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
