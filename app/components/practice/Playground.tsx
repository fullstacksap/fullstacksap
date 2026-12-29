"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import { Check, CircleAlert, Link2, Play } from "lucide-react";
import type { Problem, RunResult } from "@/engine/abap";
import { pack, unpack } from "@/lib/share";
import { createStore, useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import { primaryButton, quietButton } from "./bits";
import { EXAMPLES } from "./examples";

const CodeEditor = dynamic(() => import("./CodeEditor"), { ssr: false, loading: () => <p className="p-4 font-mono text-[13px] text-dim">Loading the editor…</p> });
const draft = createStore<{ code: string }>("fss-playground-v1", { code: "" });

export default function Playground({ data }: { data: ReactNode }) {
  const mounted = useMounted();
  return mounted ? <Live data={data} /> : <pre className="min-h-[520px] rounded-xl border border-border bg-card p-4 font-mono text-[13.5px] leading-[1.65] text-prose">{EXAMPLES[0].code}</pre>;
}

function Live({ data }: { data: ReactNode }) {
  const [code, setCode] = useState(() => draft.read().code || EXAMPLES[0].code);
  const [problems, setProblems] = useState<Problem[]>([]);
  const [result, setResult] = useState<RunResult | null>(null);
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showData, setShowData] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    let on = true;
    import("@/lib/abap-client").then((m) => m.warmUp()).then(() => on && setReady(true));
    const packed = window.location.hash.slice(1);
    if (packed)
      unpack(packed)
        .then((text) => on && setCode(text))
        .catch(() => on && setFailure("This link is broken, so here's your own draft."));
    return () => {
      on = false;
      clearTimeout(timer.current);
    };
  }, []);

  const change = useCallback((value: string) => {
    setCode(value);
    clearTimeout(timer.current);
    timer.current = setTimeout(async () => {
      draft.update(() => ({ code: value }));
      const { checkAbap } = await import("@/lib/abap-client");
      setProblems(await checkAbap(value).catch(() => []));
    }, 450);
  }, []);

  async function run() {
    if (busy) return;
    setBusy(true);
    setFailure("");
    try {
      const { runAbap } = await import("@/lib/abap-client");
      const r = await runAbap(code);
      setProblems(r.problems);
      setResult(r);
    } catch (e) {
      setResult(null);
      setFailure((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function share() {
    const url = `${window.location.origin}${window.location.pathname}#${await pack(code)}`;
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the link is in the address bar.
    }
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-2.5">
          <label className="flex items-center gap-2 font-mono text-[12.5px] text-dim">
            Example
            <select
              value=""
              onChange={(e) => {
                const example = EXAMPLES.find((x) => x.id === e.target.value);
                if (example) change(example.code);
              }}
              className="h-9 rounded-md border border-border bg-background px-2 text-[13px] text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <option value="" disabled>
                Choose one
              </option>
              {EXAMPLES.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <button type="button" onClick={share} className={cn(quietButton, "sm:ml-auto")}>
            {copied ? <Check aria-hidden className="size-3.5" /> : <Link2 aria-hidden className="size-3.5" />}
            {copied ? "Link copied" : "Share"}
          </button>
          <button type="button" onClick={run} disabled={busy || !ready} className={primaryButton}>
            <Play aria-hidden className="size-3.5" />
            {busy ? "Running…" : ready ? "Run" : "Loading ABAP…"}
          </button>
        </div>
        <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="h-[520px] min-w-0">
            <CodeEditor value={code} onChange={change} onRun={run} problems={problems} label="ABAP playground" />
          </div>
          <div aria-live="polite" className="max-h-[520px] min-h-[200px] min-w-0 overflow-auto border-t border-border p-4 lg:border-t-0 lg:border-l">
            <p className="label mb-3 text-dim">Output{result && !result.problems.length ? ` · ${result.ms} ms` : ""}</p>
            {Boolean(failure || result?.error || result?.problems.length) && (
              <div className="mb-3 flex gap-2 font-mono text-[13px] leading-relaxed text-destructive">
                <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
                <div className="min-w-0 break-words whitespace-pre-wrap">
                  {failure || result?.error || result?.problems.map((p) => <p key={`${p.line}${p.message}`}>{`Line ${p.line}: ${p.message}`}</p>)}
                </div>
              </div>
            )}
            {result?.output ? (
              <pre className="font-mono text-[13px] leading-relaxed text-prose">{result.output}</pre>
            ) : (
              !failure && !result?.error && !result?.problems.length && <p className="font-mono text-[13px] text-dim">{result ? "The program ran and wrote nothing." : "Press Run. Your code stays in this browser."}</p>
            )}
          </div>
        </div>
      </div>
      <div className="mt-6">
        <button type="button" aria-expanded={showData} onClick={() => setShowData(!showData)} className={quietButton}>
          {showData ? "Hide" : "Show"} the practice tables
        </button>
        {showData && <div className="mt-5">{data}</div>}
      </div>
    </>
  );
}
