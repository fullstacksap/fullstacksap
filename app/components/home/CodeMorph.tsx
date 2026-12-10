"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import type { HighlighterCore } from "shiki/core";
import { ShikiMagicMove } from "shiki-magic-move/react";
import "shiki-magic-move/dist/style.css";
import { cdsGrammar } from "@/lib/cds-grammar";
import type { MorphStep } from "./sap-flow-steps";

const STEP_MS = 4200;

/** One highlighter for the whole page, created on first use (no WASM: JS regex engine). */
let highlighterPromise: Promise<HighlighterCore> | null = null;
function getHighlighter() {
  highlighterPromise ??= (async () => {
    const [{ createHighlighterCore }, { createJavaScriptRegexEngine }, { bundledLanguages }, { bundledThemes }] =
      await Promise.all([
        import("shiki/core"),
        import("shiki/engine/javascript"),
        import("shiki/langs"),
        import("shiki/themes"),
      ]);
    return createHighlighterCore({
      themes: [bundledThemes["github-dark-default"](), bundledThemes["github-light-default"]()],
      langs: [bundledLanguages.shellscript(), bundledLanguages.javascript(), bundledLanguages.abap(), cdsGrammar],
      engine: createJavaScriptRegexEngine(),
    });
  })();
  return highlighterPromise;
}

/**
 * Code that morphs from one step to the next: tokens that stay slide into
 * place, new ones fade in. Cycles on its own; pauses on hover or focus;
 * click a label to jump. Without motion preference it still cycles, just
 * without the slide.
 */
export default function CodeMorph({ steps, label }: { steps: MorphStep[]; label: string }) {
  const [highlighter, setHighlighter] = useState<HighlighterCore | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const tabsRef = useRef<HTMLDivElement>(null);
  const step = steps[index];

  useEffect(() => {
    let alive = true;
    getHighlighter().then((h) => alive && setHighlighter(h));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(id);
  }, [index, paused, steps.length]);

  // Keep the active label visible without scrolling the page.
  useEffect(() => {
    const bar = tabsRef.current;
    const tab = bar?.querySelector<HTMLElement>(`[data-index="${index}"]`);
    if (!bar || !tab) return;
    const left = tab.offsetLeft - bar.clientWidth / 2 + tab.clientWidth / 2;
    bar.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  }, [index, reduced]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(step.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the code is still selectable.
    }
  }

  return (
    <figure
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-sm"
    >
      {/* Header: step labels + copy */}
      <div className="flex items-center gap-2 px-1.5 pt-1 pb-2">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label={`${label} steps`}
          className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {steps.map((s, i) => (
            <button
              key={s.label}
              data-index={i}
              role="tab"
              type="button"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`relative shrink-0 rounded-lg px-2.5 py-1.5 font-mono text-[12px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                i === index ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.label}
              {i === index && !paused && !reduced && (
                <span
                  key={index}
                  aria-hidden
                  className="absolute inset-x-2 bottom-0.5 h-px origin-left bg-brand"
                  style={{ animation: `cm-progress ${STEP_MS}ms linear forwards` }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="grid size-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
        </button>
      </div>

      {/* Body */}
      <div className="rounded-xl border border-border bg-background">
        <p className="label border-b border-border px-4 py-2 text-[10px] text-dim">
          <span className="text-brand">
            {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
          </span>
          <span className="ml-3 normal-case tracking-normal" aria-live="polite">
            {step.title}
          </span>
        </p>
        <div className="code-morph h-[clamp(176px,24svh,250px)] overflow-auto px-3 py-2.5 font-mono text-[12px] leading-[1.6]">
          {highlighter ? (
            <ShikiMagicMove
              highlighter={highlighter}
              lang={step.lang}
              theme={resolvedTheme === "light" ? "github-light-default" : "github-dark-default"}
              code={step.code}
              options={{ duration: reduced ? 0 : 650, stagger: reduced ? 0 : 0.3, lineNumbers: true }}
            />
          ) : (
            <pre className="whitespace-pre text-muted-foreground">{step.code}</pre>
          )}
        </div>
      </div>
    </figure>
  );
}
