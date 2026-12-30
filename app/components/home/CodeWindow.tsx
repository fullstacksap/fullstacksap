"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { Check, Copy } from "lucide-react";
import type { HighlighterCore } from "shiki/core";
import { codeToKeyedTokens } from "shiki-magic-move/core";
import { ShikiMagicMovePrecompiled } from "shiki-magic-move/react";
import "shiki-magic-move/dist/style.css";
import { cdsGrammar } from "@/lib/cds-grammar";
import type { MorphStep } from "./sap-flow-steps";

/** One highlighter for the page, created on first use (JS regex engine, no WASM). */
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

/** Longer code stays on screen longer. */
const stepMs = (s: MorphStep) => 2600 + 380 * s.code.split("\n").length;

const basename = (path: string) => path.split("/").pop() ?? path;

/** Small file-type badge, like an editor's file icon. */
function FileBadge({ file }: { file: string }) {
  const [text, color] = file.endsWith(".abap")
    ? ["ABAP", "#a78bfa"]
    : file.endsWith(".asddls")
      ? ["DDL", "#2dd4bf"]
      : file.endsWith(".js")
        ? ["JS", "#e8c547"]
        : ["CDS", "#4c9aff"];
  return (
    <span aria-hidden className="font-sans text-[9px] font-semibold" style={{ color }}>
      {text}
    </span>
  );
}

function Dots() {
  return (
    <span aria-hidden className="flex shrink-0 gap-1.5 px-1">
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

/**
 * One window that switches chrome with the step: a terminal for commands,
 * an editor with file tabs for code. Code morphs between steps. Cycles on
 * its own, pauses on hover/focus; the progress bar jumps to any step.
 */
export default function CodeWindow({ steps, label }: { steps: MorphStep[]; label: string }) {
  const [highlighter, setHighlighter] = useState<HighlighterCore | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [copied, setCopied] = useState(false);
  const [seen, setSeen] = useState(true);
  const box = useRef<HTMLElement>(null);
  const { resolvedTheme } = useTheme();
  const reduced = useReducedMotion();
  const step = steps[index];
  const ms = stepMs(step);
  const theme = resolvedTheme === "light" ? "github-light-default" : "github-dark-default";

  // Tokenise every step with its own language and the current theme.
  // (The <ShikiMagicMove> wrapper keeps the lang and theme it mounted with,
  // so later steps were highlighted as shell and never switched theme.)
  const compiled = useMemo(
    () =>
      highlighter
        ? steps.map((s) => codeToKeyedTokens(highlighter, s.code, { lang: s.lang, theme }, s.view === "editor"))
        : null,
    [highlighter, steps, theme]
  );
  const lineNumbers = step.view === "editor";
  const morph = useMemo(
    () => ({
      duration: reduced ? 0 : 800,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      stagger: 0,
      lineNumbers,
    }),
    [reduced, lineNumbers]
  );

  useEffect(() => {
    let alive = true;
    // The plain text is already there, so the colours can wait until the page has settled.
    const id = setTimeout(() => getHighlighter().then((h) => alive && setHighlighter(h)), 300);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, []);

  // Only while it's on the screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !seen || reduced) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % steps.length), ms);
    return () => clearTimeout(id);
  }, [index, paused, seen, reduced, ms, steps.length]);

  // Editor tabs: files opened in this run of editor steps, last three, active last.
  const openFiles: string[] = [];
  for (let i = index; i >= 0 && steps[i].view === "editor"; i--) {
    const s = steps[i];
    if (s.view === "editor") openFiles.unshift(s.file);
  }
  const tabs = openFiles.slice(-3);

  async function copy() {
    const text =
      step.view === "terminal"
        ? step.code
            .split("\n")
            .filter((l) => l.startsWith("$ "))
            .map((l) => l.slice(2))
            .join("\n")
        : step.code;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the code is still selectable.
    }
  }

  return (
    <figure ref={box} aria-label={label} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        className="panel group"
      >
        {/* Chrome: terminal title or editor tabs */}
        <div key={step.view} className="cw-fade flex h-9 items-center border-b border-border pl-3">
          <Dots />
          {step.view === "terminal" ? (
            <p className="flex-1 pr-14 text-center font-mono text-[12px] text-dim">zsh — {step.cwd}</p>
          ) : (
            <ul className="ml-3 flex h-full min-w-0 flex-1 items-end overflow-hidden">
              {tabs.map((f) => {
                const active = f === step.file;
                return (
                  <li
                    key={f}
                    title={f}
                    className={`flex h-full items-center gap-1.5 border-r border-border px-3 font-mono text-[12px] ${
                      active
                        ? "relative shrink-0 bg-hover text-foreground before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-signal"
                        : "hidden min-w-0 text-muted-foreground sm:flex"
                    }`}
                  >
                    <FileBadge file={f} />
                    <span className="truncate">{basename(f)}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Code */}
        <div className="code-morph relative h-[clamp(208px,25svh,250px)] overflow-auto px-4 py-3 font-mono text-[12px] leading-[1.65] [font-variant-ligatures:none]">
          {compiled ? (
            <ShikiMagicMovePrecompiled steps={compiled} step={index} options={morph} />
          ) : (
            <pre className="whitespace-pre text-muted-foreground">{step.code}</pre>
          )}
        </div>

        <button
          type="button"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          className="absolute top-11 right-2 grid size-8 place-items-center rounded-lg border border-border bg-card text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
        </button>

        {/* Progress: one segment per step */}
        <div className="flex gap-1 border-t border-border px-3" role="tablist" aria-label={`${label} steps`}>
          {steps.map((s, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Step ${i + 1}: ${s.title}`}
              title={s.title}
              onClick={() => setIndex(i)}
              className="group/seg flex-1 py-2.5 focus-visible:outline-none"
            >
              <span className="relative block h-[3px] overflow-hidden rounded-full bg-border group-hover/seg:bg-foreground/25 group-focus-visible/seg:ring-2 group-focus-visible/seg:ring-ring">
                {i < index && <span className="absolute inset-0 bg-foreground/35" />}
                {i === index && (
                  <span
                    key={`${index}-${paused}-${seen}`}
                    className={`absolute inset-0 origin-left bg-signal ${paused || !seen ? "" : "cw-progress"}`}
                    style={{ animationDuration: `${ms}ms` }}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-4 px-1 text-[13px]" aria-live="polite">
        <span className="text-muted-foreground">
          <span className="mr-2 font-mono text-[12px] text-brand">
            {String(index + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")}
          </span>
          {step.title}
        </span>
        <span className="hidden truncate font-mono text-[12px] text-dim sm:block">
          {step.view === "editor" ? step.file : "terminal"}
        </span>
      </figcaption>
    </figure>
  );
}
