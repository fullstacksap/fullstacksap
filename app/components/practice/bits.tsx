import type { Difficulty, Engine } from "@/lib/practice";
import { ENGINE_TONE } from "@/lib/tones";
import { cn } from "@/lib/utils";

const COLOR: Record<Difficulty, string> = { easy: "text-live", medium: "text-warn", hard: "text-destructive" };
const BARS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
/** Difficulty: three small bars and the word, green, amber or red. */
export const Level = ({ level }: { level: Difficulty }) => (
  <span className={cn("inline-flex items-center gap-2 text-[13px] font-medium", COLOR[level])}>
    <span aria-hidden className="flex items-end gap-[2px]">
      {[1, 2, 3].map((n) => (
        <span key={n} style={{ height: 3 + n * 3 }} className={cn("w-[3px] rounded-full", n <= BARS[level] ? "bg-current" : "bg-foreground/15")} />
      ))}
    </span>
    <span className="capitalize">{level}</span>
  </span>
);

const NAMES: Record<Engine, string> = { abap: "ABAP", odata: "OData", xpath: "XPath" };
export const EngineTag = ({ engine }: { engine: Engine }) => (
  <span data-tone={ENGINE_TONE[engine]} className="chip">
    {NAMES[engine]}
  </span>
);

const ring = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
export const primaryButton = `btn ${ring}`;
export const quietButton = `btn-quiet ${ring}`;
