"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Check, CircleAlert, Lightbulb, Play, RotateCcw, X } from "lucide-react";
import type { Problem } from "@/engine/abap";
import { cn } from "@/lib/utils";
import { useMounted } from "@/lib/store";
import { markSolved, savedCode, saveCode, usePractice } from "@/lib/practice-store";
import { checkAbapAnswer, checkOData, checkXPath, type Outcome, type Spec } from "./check-answer";
import { primaryButton, quietButton } from "./bits";

const CodeEditor = dynamic(() => import("./CodeEditor"), { ssr: false, loading: () => <p className="p-4 font-mono text-[13px] text-dim">Loading the editor…</p> });

type Props = {
  slug: string;
  spec: Spec;
  starter: string;
  file: string;
  /** Rendered on the server, so the task is readable without JavaScript. */
  header: ReactNode;
  problem: ReactNode;
  hints: ReactNode[];
  data?: ReactNode;
  solution: ReactNode;
  why: ReactNode;
  next?: { slug: string; title: string };
};

type Tab = "problem" | "hints" | "data" | "solution";

export default function Workspace({ slug, spec, starter, file, header, problem, hints, data, solution, why, next }: Props) {
  const mounted = useMounted();
  const solved = Boolean(usePractice().solved[slug]);
  const [tab, setTab] = useState<Tab>("problem");
  const [shown, setShown] = useState(0);
  const [reveal, setReveal] = useState(false);

  const tabs: { id: Tab; label: string }[] = [
    { id: "problem", label: "Task" },
    { id: "hints", label: `Hints ${shown}/${hints.length}` },
    ...(data ? [{ id: "data" as const, label: "Data" }] : []),
    { id: "solution", label: "Solution" },
  ];

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const to = tabs[(tabs.findIndex((t) => t.id === tab) + step + tabs.length) % tabs.length].id;
    setTab(to);
    document.getElementById(`tab-${to}`)?.focus();
  };
  const panel = (id: Tab) => ({ id: `panel-${id}`, role: "tabpanel", "aria-labelledby": `tab-${id}`, hidden: tab !== id });

  return (
    <div className="grid pt-16 lg:h-dvh lg:min-h-[640px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="flex min-h-0 min-w-0 flex-col border-border lg:border-r">
        <div className="border-b border-border px-5 pt-5 md:px-8 lg:px-6">
          {header}
          <div role="tablist" aria-label="Challenge" onKeyDown={onKey} className="-mb-px flex gap-5 overflow-x-auto [scrollbar-width:none]">
            {tabs.map((t) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={tab === t.id ? 0 : -1}
                onClick={() => setTab(t.id)}
                className={cn(
                  "shrink-0 border-b-2 border-transparent py-2.5 font-mono text-[13px] text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  tab === t.id && "border-foreground text-foreground"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="practice-text min-h-0 flex-1 overflow-y-auto px-5 py-5 md:px-8 lg:px-6">
          <div {...panel("problem")}>{problem}</div>
          <div {...panel("hints")}>
            <ol className="space-y-3">
              {hints.slice(0, shown).map((h, i) => (
                <li key={i} className="rounded-lg border border-border bg-card px-4 py-3">
                  {h}
                </li>
              ))}
            </ol>
            {shown < hints.length ? (
              <button type="button" onClick={() => setShown(shown + 1)} className={cn(quietButton, shown > 0 && "mt-4")}>
                <Lightbulb aria-hidden className="size-4" />
                {shown ? "Next hint" : "Show the first hint"}
              </button>
            ) : (
              <p className="mt-4 text-[14px] text-dim">That was the last one. The solution is in the next tab.</p>
            )}
          </div>
          {data && <div {...panel("data")}>{data}</div>}
          <div {...panel("solution")}>
            {reveal || solved ? (
              <>
                {solution}
                {why}
              </>
            ) : (
              <>
                <p className="mb-4">Give it an honest try first. You learn more from a wrong answer than from reading a right one.</p>
                <button type="button" onClick={() => setReveal(true)} className={quietButton}>
                  Show the solution
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex min-h-0 min-w-0 flex-col border-t border-border bg-card lg:border-t-0">
        {mounted ? (
          <Answer key={slug} slug={slug} spec={spec} starter={starter} file={file} solved={solved} why={why} next={next} />
        ) : (
          <pre className="min-h-[420px] overflow-auto p-4 font-mono text-[13.5px] leading-[1.65] text-prose">{starter}</pre>
        )}
      </div>
    </div>
  );
}

const HELP = {
  abap: "",
  odata: "Jobs?$filter=…",
  xpath: "/Orders/…",
};

function Answer({ slug, spec, starter, file, solved, why, next }: Pick<Props, "slug" | "spec" | "starter" | "file" | "why" | "next"> & { solved: boolean }) {
  const isAbap = spec.engine === "abap";
  const [code, setCode] = useState(() => savedCode(slug) ?? starter);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(!isAbap);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    if (!isAbap) return;
    let on = true;
    import("@/lib/abap-client").then((m) => m.warmUp()).then(() => on && setReady(true));
    return () => {
      on = false;
    };
  }, [isAbap]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const change = useCallback(
    (value: string) => {
      setCode(value);
      clearTimeout(timer.current);
      timer.current = setTimeout(async () => {
        saveCode(slug, value === starter ? undefined : value);
        if (isAbap) {
          const { checkAbap } = await import("@/lib/abap-client");
          setProblems(await checkAbap(value).catch(() => []));
        }
      }, 450);
    },
    [slug, starter, isAbap]
  );

  const run = useCallback(async () => {
    if (busy || !code.trim()) return;
    setBusy(true);
    try {
      let result: Outcome;
      if (isAbap) {
        const r = await checkAbapAnswer(code, spec);
        setProblems(r.problems);
        result = r.problems.length ? { tests: [], error: `Line ${r.problems[0].line}: ${r.problems[0].message}` } : r;
      } else {
        result = await (spec.engine === "odata" ? checkOData : checkXPath)(code.trim(), spec);
      }
      setOutcome(result);
      if (result.tests.length && result.tests.every((t) => t.ok)) markSolved(slug);
    } catch (e) {
      setOutcome({ tests: [], error: (e as Error).message });
    } finally {
      setBusy(false);
    }
  }, [busy, code, isAbap, slug, spec]);

  const passed = outcome?.tests.filter((t) => t.ok).length ?? 0;
  const all = Boolean(outcome?.tests.length) && passed === outcome!.tests.length;

  return (
    <>
      <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
        <span className="label min-w-0 truncate text-[10.5px] text-dim">{file}</span>
        {solved && (
          <span className="inline-flex items-center gap-1 font-mono text-[12px] text-live">
            <Check aria-hidden className="size-3.5" /> Solved
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            change(starter);
            setOutcome(null);
          }}
          className={cn(quietButton, "ml-auto")}
        >
          <RotateCcw aria-hidden className="size-3.5" />
          <span className="max-sm:sr-only">Start over</span>
        </button>
        <button type="button" onClick={run} disabled={busy || !ready} className={primaryButton}>
          <Play aria-hidden className="size-3.5" />
          {busy ? "Running…" : ready ? "Run" : "Loading ABAP…"}
        </button>
      </div>

      <div className={isAbap ? "h-[440px] min-h-0 lg:h-auto lg:flex-[3]" : "min-h-[88px] px-3"}>
        <CodeEditor value={code} onChange={change} onRun={run} problems={problems} abap={isAbap} label={`Your ${spec.engine === "abap" ? "ABAP code" : spec.engine === "odata" ? "OData query" : "XPath expression"}`} hint={HELP[spec.engine]} />
      </div>

      <div aria-live="polite" className={cn("min-h-[180px] overflow-y-auto border-t border-border px-4 py-4", isAbap ? "lg:flex-[2]" : "lg:flex-1")}>
        {!outcome && (
          <p className="font-mono text-[13px] text-dim">
            Press Run, or <kbd>Ctrl</kbd> + <kbd>Enter</kbd> (<kbd>⌘</kbd> on a Mac). Your code runs in this browser. Nothing is sent anywhere.
          </p>
        )}
        {outcome?.error && (
          <p className="mb-4 flex gap-2 font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-destructive">
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
            <span className="min-w-0 break-words">{outcome.error}</span>
          </p>
        )}
        {outcome && outcome.tests.length > 0 && (
          <>
            <p className={cn("mb-3 font-mono text-[14px] font-bold", all ? "text-live" : "text-foreground")}>
              {all ? `All ${passed} tests pass.` : `${passed} of ${outcome.tests.length} tests pass.`}
            </p>
            <ul className="space-y-2">
              {outcome.tests.map((t) => (
                <li key={t.name} className="rounded-lg border border-border px-3 py-2">
                  <p className="flex items-center gap-2 font-mono text-[13px]">
                    {t.ok ? <Check aria-label="passed" className="size-4 text-live" /> : <X aria-label="failed" className="size-4 text-destructive" />}
                    <span className="min-w-0 truncate">{t.name}</span>
                    <span className="ml-auto shrink-0 text-[11.5px] text-dim">{t.ms < 1 ? "<1" : Math.round(t.ms)} ms</span>
                  </p>
                  {!t.ok && (
                    <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 font-mono text-[12.5px]">
                      <dt className="text-dim">expected</dt>
                      <dd className="max-h-40 overflow-auto break-words whitespace-pre-wrap text-live">{t.expect || "(empty)"}</dd>
                      <dt className="text-dim">{t.error ? "error" : "yours"}</dt>
                      <dd className="max-h-40 overflow-auto break-words whitespace-pre-wrap text-destructive">{t.error || t.got || "(empty)"}</dd>
                    </dl>
                  )}
                </li>
              ))}
            </ul>
          </>
        )}
        {all && (
          <div className="practice-text mt-5 border-t border-border pt-4">
            {why}
            <div className="mt-5 flex flex-wrap gap-3">
              {next && (
                <Link href={`/practice/${next.slug}`} className={primaryButton}>
                  Next: {next.title} →
                </Link>
              )}
              <Link href="/practice" className={quietButton}>
                All challenges
              </Link>
            </div>
          </div>
        )}
        {!isAbap && outcome?.output && (
          <div className="mt-5">
            <p className="label mb-2 text-dim">What your answer returned</p>
            <pre className="max-h-80 overflow-auto rounded-lg border border-border bg-background p-3 font-mono text-[12.5px] leading-relaxed text-prose">{outcome.output}</pre>
          </div>
        )}
      </div>
    </>
  );
}
