import type { Difficulty, Engine } from "@/lib/practice";

const TONE: Record<Difficulty, string> = { easy: "text-live", medium: "text-warn", hard: "text-destructive" };
export const Level = ({ level }: { level: Difficulty }) => <span className={`font-mono text-[12px] capitalize ${TONE[level]}`}>{level}</span>;

const NAMES: Record<Engine, string> = { abap: "ABAP", odata: "OData", xpath: "XPath" };
export const EngineTag = ({ engine }: { engine: Engine }) => (
  <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">{NAMES[engine]}</span>
);

export const primaryButton =
  "inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 font-mono text-[13px] text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50";
export const quietButton =
  "inline-flex h-9 items-center gap-2 rounded-lg border border-border px-3 font-mono text-[12.5px] text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50";
