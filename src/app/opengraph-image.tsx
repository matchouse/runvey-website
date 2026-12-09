import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Runvey: Git push to production, on any server you choose. Open-source deployments from Git.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/* Mirrors the homepage hero: the #0b0c0e panel with its halftone dot cloud, the two-tone headline and the Projects console
   screenshot rising from the bottom edge in the same framed style. */
const C = {
  panel: "#0b0c0e",
  ink: "#ffffff",
  muted: "rgba(255, 255, 255, 0.48)",
  soft: "rgba(255, 255, 255, 0.68)",
  signal: "#69a7ff",
};

const asset = (...p: string[]) => readFile(join(process.cwd(), "src/assets", ...p));

export default async function OpenGraphImage() {
  const [manropeMedium, manropeSemi, figtree, mono, shot, dots] = await Promise.all([
    asset("fonts", "Manrope-Medium.ttf"),
    asset("fonts", "Manrope-SemiBold.ttf"),
    asset("fonts", "Figtree-650.ttf"),
    asset("fonts", "GeistMono-Medium.ttf"),
    asset("hero", "projects.png"),
    // A frame of the real hero shader (hero-dots.tsx) captured from the site at
    // 1200×630 on the hero background. Recapture it if the shader changes.
    asset("og", "hero-dots.png"),
  ]);
  const shotSrc = `data:image/png;base64,${shot.toString("base64")}`;
  const dotsSrc = `data:image/png;base64,${dots.toString("base64")}`;

  // Screenshot is 2560×1520; shown 960 wide, so 570 tall, cropped by the edge.
  const SHOT_W = 960;
  const SHOT_H = Math.round((SHOT_W * 1520) / 2560);
  const SHOT_TOP = 318;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          position: "relative",
          overflow: "hidden",
          background: C.panel,
          color: C.ink,
          fontFamily: "Manrope",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dotsSrc} width={1200} height={630} alt="" style={{ position: "absolute", top: 0, left: 0 }} />

        {/* Brand, top left */}
        <div style={{ display: "flex", position: "absolute", top: 40, left: 56, alignItems: "center", gap: 12 }}>
          <svg width="38" height="38" viewBox="0 0 44 44">
            <rect x="1" y="1" width="42" height="42" rx="12" fill="#111317" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
            <path d="M13.25 33.5 18.8 10.5M30.75 33.5 25.2 10.5" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M22 32.5V11.5" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 4" />
          </svg>
          <span style={{ fontFamily: "Figtree", fontSize: 27, fontWeight: 600, letterSpacing: -1.2 }}>Runvey</span>
        </div>

        {/* Status, top right */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 48,
            right: 56,
            alignItems: "center",
            gap: 10,
            fontFamily: "Geist Mono",
            fontSize: 14,
            letterSpacing: 1.5,
            color: C.soft,
          }}
        >
          <span
            style={{
              padding: "5px 11px",
              borderRadius: 999,
              color: C.panel,
              background: "#ffffff",
              fontSize: 12,
            }}
          >
            IN DEVELOPMENT
          </span>
          <span>EARLY ACCESS 2027</span>
        </div>

        {/* Headline, centred like the site hero */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "absolute",
            top: 128,
            left: 0,
            right: 0,
            fontSize: 64,
            fontWeight: 500,
            letterSpacing: -2.9,
            lineHeight: 1.04,
          }}
        >
          <span>Git push to production,</span>
          <span style={{ color: C.muted }}>on any server you choose.</span>
        </div>

        {/* Console screenshot in the hero's frame, cut off by the bottom edge */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: SHOT_TOP,
            left: (1200 - SHOT_W - 12) / 2,
            padding: 6,
            borderRadius: 22,
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ display: "flex", overflow: "hidden", borderRadius: 17 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shotSrc} width={SHOT_W} height={SHOT_H} alt="" />
          </div>
        </div>

        {/* Soft fade so the screenshot sinks into the edge */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 110,
            backgroundImage: "linear-gradient(180deg, rgba(11,12,14,0), rgba(11,12,14,0.85))",
          }}
        />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: manropeMedium, weight: 500, style: "normal" },
        { name: "Manrope", data: manropeSemi, weight: 600, style: "normal" },
        // Static Figtree instance at weight 650, matching .brandName on the site.
        { name: "Figtree", data: figtree, weight: 600, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
