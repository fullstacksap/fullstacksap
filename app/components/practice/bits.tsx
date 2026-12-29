import type { Difficulty, Engine } from "@/lib/practice";

const TONE: Record<Difficulty, string> = { easy: "text-live", medium: "text-warn", hard: "text-destructive" };
export const Level = ({ level }: { level: Difficulty }) => <span className={`text-[14px] font-medium capitalize ${TONE[level]}`}>{level}</span>;

const NAMES: Record<Engine, string> = { abap: "ABAP", odata: "OData", xpath: "XPath" };
export const EngineTag = ({ engine }: { engine: Engine }) => (
  <span className="rounded-md border border-border px-1.5 py-0.5 text-[14px] text-muted-foreground">{NAMES[engine]}</span>
);

export const primaryButton =
  "key h-10 px-4 text-[15px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";
export const quietButton =
  "inline-flex h-10 items-center gap-2 rounded-[12px] border border-border px-3.5 text-[14.5px] font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-50";
