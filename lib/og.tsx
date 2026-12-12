import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Share images: 1200x630, the size LinkedIn, X, Slack and WhatsApp all crop well. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Dark theme tokens from app/globals.css. next/og can't read CSS variables.
const C = {
  bg: "#0a0a0b",
  fg: "#ededee",
  muted: "#9b9ba3",
  dim: "#6e6e76",
  brand: "#4c9aff",
  primary: "#0070f2",
  border: "rgba(255,255,255,.09)",
};

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

type OgProps = {
  /** Small blue line above the title, e.g. "SAP Basics · Lesson 01". */
  eyebrow: string;
  title: string;
  description?: string;
};

export async function ogImage({ eyebrow, title, description }: OgProps) {
  const [mono400, mono800, inter400, markSvg] = await Promise.all([
    font("jetbrains-mono-latin-400-normal.woff"),
    font("jetbrains-mono-latin-800-normal.woff"),
    font("inter-latin-400-normal.woff"),
    readFile(join(process.cwd(), "public/brand/mark.svg")),
  ]);
  const mark = `data:image/svg+xml;base64,${markSvg.toString("base64")}`;
  const titleSize = title.length > 48 ? 60 : title.length > 28 ? 70 : 84;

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
          backgroundColor: C.bg,
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,.07) 1.5px, transparent 1.5px)`,
          backgroundSize: "28px 28px",
          color: C.fg,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "JetBrains Mono", fontSize: 24 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
          <img src={mark} width={30} height={30} alt="" />
          <span style={{ display: "flex", fontWeight: 800 }}>
            <span style={{ color: C.fg }}>fullstack</span>
            <span style={{ color: C.brand }}>SAP</span>
          </span>
          <span style={{ color: C.dim }}>/ fullstacksap.com</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1000 }}>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontSize: 24,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: C.brand,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "JetBrains Mono",
              fontWeight: 800,
              fontSize: titleSize,
              lineHeight: 1.05,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          {description && (
            <div style={{ display: "flex", fontSize: 30, lineHeight: 1.4, color: C.muted, maxWidth: 960 }}>
              {description}
            </div>
          )}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: `1px solid ${C.border}`,
            paddingTop: 24,
            fontFamily: "JetBrains Mono",
            fontSize: 22,
            color: C.dim,
          }}
        >
          <span>Free · open source · step by step</span>
          <span style={{ color: C.muted }}>Learn SAP from zero</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "JetBrains Mono", data: mono400, weight: 400, style: "normal" },
        { name: "JetBrains Mono", data: mono800, weight: 800, style: "normal" },
        { name: "Inter", data: inter400, weight: 400, style: "normal" },
      ],
    }
  );
}
