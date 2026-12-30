import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { LETTERS, VIEW_H, VIEW_W, VIEW_X, VIEW_Y } from "@/app/components/home/sap-letters";

/** Share images: 1200x630, the size LinkedIn, X, Slack and WhatsApp all crop well. */
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// The dark tokens from app/globals.css. next/og can't read CSS variables.
const C = { ground: "#0b0b0c", text: "#ededee", grey: "#a1a1a9", dim: "#7e7e87" };

const font = (name: string) => readFile(join(process.cwd(), "assets/fonts", name));

/** The letters from the landing page, switched on. */
const letters = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}">${LETTERS.map(
  (l) => `${l.walls.map((w) => `<path d="${w.variants.normal.d}" fill="${w.top ? "#6cb0ff" : "#004a9f"}"/>`).join("")}<path d="${l.face}" fill="#0070f2" fill-rule="evenodd"/>`
).join("")}</svg>`;

type OgProps = {
  /** Small line above the title, e.g. "SAP Basics, lesson 1". */
  eyebrow: string;
  title: string;
  description?: string;
  /** Shows the SAP letters under the title. For the landing page. */
  mark?: boolean;
};

export async function ogImage({ eyebrow, title, description, mark }: OgProps) {
  const [mono, inter, logo] = await Promise.all([font("jetbrains-mono-latin-500-normal.woff"), font("inter-latin-400-normal.woff"), readFile(join(process.cwd(), "public/brand/mark.svg"))]);
  const svg = (s: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(s).toString("base64")}`;
  const size = mark ? 68 : title.length > 52 ? 52 : title.length > 26 ? 62 : 76;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "68px 76px", backgroundColor: C.ground, color: C.text, fontFamily: "Inter" }}>
        <div style={{ display: "flex", fontSize: 26, color: C.dim }}>{eyebrow}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "JetBrains Mono", fontSize: size, lineHeight: 1.12, letterSpacing: size * -0.045, maxWidth: 1000 }}>{title}</div>
          {mark && (
            // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img
            <img src={svg(letters)} alt="" width={416} height={200} style={{ marginTop: 34 }} />
          )}
          {description && <div style={{ display: "flex", marginTop: 28, fontSize: 30, lineHeight: 1.45, color: C.grey, maxWidth: 860 }}>{description}</div>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img */}
          <img src={svg(logo)} width={28} height={28} alt="" />
          fullstackSAP.com
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "JetBrains Mono", data: mono, weight: 500, style: "normal" },
        { name: "Inter", data: inter, weight: 400, style: "normal" },
      ],
    }
  );
}
