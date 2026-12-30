import Image from "next/image";
import { Blocks, Bot, Cloud, Sparkles } from "lucide-react";
import { trackTone } from "@/lib/tones";

const IMAGES: Record<string, string> = {
  "sap-basics": "s4hana",
  "abap-basics": "abap",
  "abap-cloud": "rap",
  cap: "cap",
  fiori: "fiori",
  "integration-suite": "cpi",
  "pi-po": "pipo",
  "btp-admin": "btp",
};
const ICONS = { "business-ai": Sparkles, "ai-at-work": Bot, grow: Cloud } as const;

/** The product's own symbol, on white because that's what it was drawn for. */
export default function TrackIcon({ slug }: { slug: string }) {
  const Icon = ICONS[slug as keyof typeof ICONS] ?? Blocks;
  return (
    <span aria-hidden data-tone={trackTone(slug)} className="tile">
      {IMAGES[slug] ? <Image src={`/icon/${IMAGES[slug]}.png`} alt="" width={64} height={64} /> : <Icon />}
    </span>
  );
}
