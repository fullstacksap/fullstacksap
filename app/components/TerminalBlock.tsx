"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

type Line = { kind: "cmd" | "agent" | "ok"; text: string };

/**
 * Scripted mock-up of the planned course: an AI agent teaches SAP inside your
 * terminal. Nothing here runs; "sap-tutor" does not exist yet.
 */
const SCRIPT: Line[] = [
  { kind: "cmd", text: "sap-tutor start cap" },
  { kind: "agent", text: "Lesson 1: your first CAP service. Run: cds init bookshop" },
  { kind: "cmd", text: "cds init bookshop && cd bookshop" },
  { kind: "agent", text: "Good. Now add an entity to db/schema.cds. Want a hint?" },
  { kind: "cmd", text: "yes" },
  { kind: "ok", text: "Checked your schema. Lesson 1 complete." },
];

const TYPE_MS = 28;
const PAUSE_MS = 650;

export default function TerminalBlock() {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(0); // fully shown lines
  const [typed, setTyped] = useState(0); // characters of the current line

  useEffect(() => {
    if (reduceMotion) return;
    let t: ReturnType<typeof setTimeout>;
    if (done >= SCRIPT.length) {
      t = setTimeout(() => {
        setDone(0);
        setTyped(0);
      }, 4000);
      return () => clearTimeout(t);
    }
    const line = SCRIPT[done];
    if (line.kind === "cmd" && typed < line.text.length) {
      t = setTimeout(() => setTyped(typed + 1), TYPE_MS);
    } else {
      t = setTimeout(() => {
        setDone(done + 1);
        setTyped(0);
      }, PAUSE_MS);
    }
    return () => clearTimeout(t);
  }, [done, typed, reduceMotion]);

  const shown = reduceMotion ? SCRIPT.length : done;
  const current = !reduceMotion && done < SCRIPT.length ? SCRIPT[done] : null;

  return (
    <div className="border border-border bg-card font-mono">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-[11px] tracking-[0.14em] text-dim uppercase">
          Learn in your terminal
        </span>
        <span className="border border-primary/40 px-2.5 py-1 text-[10px] tracking-[0.14em] text-brand uppercase">
          Preview · coming soon
        </span>
      </div>

      <div
        className="h-44 space-y-1.5 overflow-hidden px-4 py-3.5 text-[12.5px] leading-relaxed"
        role="img"
        aria-label="Preview of an AI agent teaching a CAP lesson in the terminal. Not available yet."
      >
        {SCRIPT.slice(0, shown).map((l, i) => (
          <Row key={i} line={l} />
        ))}
        {current &&
          (current.kind === "cmd" ? (
            <Row line={{ ...current, text: current.text.slice(0, typed) }} caret />
          ) : (
            <Row line={current} />
          ))}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border px-4 py-2.5 text-[10px] tracking-[0.14em] text-dim uppercase">
        <span>AI agent tutor</span>
        <span>Runs in your terminal</span>
        <span>Not released yet</span>
      </div>
    </div>
  );
}

function Row({ line, caret }: { line: Line; caret?: boolean }) {
  const prefix = line.kind === "cmd" ? "$" : line.kind === "agent" ? "tutor" : "✓";
  const color =
    line.kind === "cmd" ? "text-foreground" : line.kind === "ok" ? "text-brand" : "text-muted-foreground";
  return (
    <p className={`break-words ${color}`}>
      <span aria-hidden className="mr-2 text-dim select-none">
        {prefix}
      </span>
      {line.text}
      {caret && (
        <span aria-hidden className="ml-px inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-brand" />
      )}
    </p>
  );
}
