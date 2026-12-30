import type { Difficulty, Engine } from "@/lib/practice";

const BARS: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3 };
/** Difficulty as three small bars. The word is there too, unless `quiet`: then only for screen readers. */
export const Level = ({ level, quiet }: { level: Difficulty; quiet?: boolean }) => (
  <span className="inline-flex items-center gap-2 text-[13px] text-dim">
    <span aria-hidden className="flex items-end gap-[2px]">
      {[1, 2, 3].map((n) => (
        <span key={n} style={{ height: 3 + n * 3 }} className={`w-[3px] rounded-full ${n <= BARS[level] ? "bg-foreground/75" : "bg-foreground/15"}`} />
      ))}
    </span>
    <span className={quiet ? "sr-only" : "capitalize"}>{level}</span>
  </span>
);

const NAMES: Record<Engine, string> = { abap: "ABAP", odata: "OData", xpath: "XPath" };
export const EngineTag = ({ engine }: { engine: Engine }) => (
  <span className="text-[13px] text-dim">{NAMES[engine]}</span>
);

const ring = "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none";
export const primaryButton = `btn ${ring}`;
export const quietButton = `btn-quiet ${ring}`;
