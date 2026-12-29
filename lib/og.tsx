import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { look, type Tone } from "./look";

/** Share images: 1200x630, the size LinkedIn, X, Slack and WhatsApp all crop well. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// The paper colours from app/globals.css. next/og can't read CSS variables.
const TONES: Record<Tone, string> = { blue: "#0068e0", sky: "#7cc0ff", sun: "#ffc83d", coral: "#ff7a5a", mint: "#45d9a4", lilac: "#b09dff" };
const INK = "#0d1637";

// The folder is part of each call on purpose: with a free path, Next would pack the whole project.
const asset = (name: string) => readFile(join(process.cwd(), "assets", name));
const font = (name: string) => readFile(join(process.cwd(), "assets/fonts", name));
const object = (name: string) => readFile(join(process.cwd(), "public/town", `${name}.webp`));
/** next/og draws PNG, our pictures are WebP. */
const picture = async (webp: Promise<Buffer>, width: number) => `data:image/png;base64,${(await sharp(await webp).resize(width).png().toBuffer()).toString("base64")}`;

type OgProps = {
  /** Small line above the title, e.g. "SAP Basics, lesson 1". */
  eyebrow: string;
  title: string;
  description?: string;
  /** Path or page whose colour and object it wears (lib/look.ts). Without it: the town at night. */
  wears?: string;
};

export async function ogImage({ eyebrow, title, description, wears }: OgProps) {
  const { tone, art } = look(wears ?? "guides");
  const ground = wears ? TONES[tone] : "#121d4b";
  const text = wears && tone !== "blue" ? INK : "#ffffff";
  const [display, inter, markSvg, image] = await Promise.all([
    font("bricolage-grotesque-latin-800-normal.woff"),
    font("inter-latin-400-normal.woff"),
    readFile(join(process.cwd(), "public/brand/mark.svg")),
    wears ? picture(object(art), 560) : picture(asset("town-lit.webp"), 900),
  ]);
  const mark = `data:image/svg+xml;base64,${markSvg.toString("base64")}`;
  const size = title.length > 52 ? 62 : title.length > 30 ? 74 : title.length > 16 ? 92 : 116;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: ground, color: text, fontFamily: "Inter" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
        <img src={image} alt="" style={wears ? { position: "absolute", right: 8, bottom: 40, width: 500 } : { position: "absolute", right: -110, bottom: -10, width: 860 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 60px", width: wears ? 760 : 640 }}>
          <div style={{ display: "flex", fontSize: 28 }}>{eyebrow}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: size, lineHeight: 0.96, letterSpacing: size * -0.035 }}>{title}</div>
            {description && <div style={{ display: "flex", marginTop: 24, fontSize: 29, lineHeight: 1.35, maxWidth: 620 }}>{description}</div>}
          </div>
          <div style={{ display: "flex", alignItems: "center", alignSelf: "flex-start", gap: 12, padding: "12px 20px 12px 16px", borderRadius: 16, backgroundColor: "#fff8ea", color: INK, fontFamily: "Bricolage", fontSize: 28 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
            <img src={mark} width={30} height={30} alt="" />
            fullstackSAP.com
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Bricolage", data: display, weight: 800, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
      ],
    }
  );
}
