"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { primaryButton } from "../practice/bits";

/** Server and first render say Ctrl: most SAP developers sit at Windows. */
const useMac = () => useSyncExternalStore(() => () => {}, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false);

type Snippet = { id: string; name: string; code: string; link: string; html: string };

/** Real ABAP on the landing page. Nothing is loaded until somebody presses Run. */
export default function RunAbap({ snippets }: { snippets: Snippet[] }) {
  const [at, setAt] = useState(0);
  const mac = useMac();
  const [output, setOutput] = useState<{ id: string; text: string; ms: number; at: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const s = snippets[at];
  const shown = output?.id === s.id ? output : null;

  async function run() {
    setBusy(true);
    try {
      const { runAbap, warmUp } = await import("@/lib/abap-client");
      await warmUp();
      const r = await runAbap(s.code);
      setOutput({ id: s.id, text: r.error ?? r.output, ms: r.ms, at: Date.now() });
    } catch (e) {
      setOutput({ id: s.id, text: (e as Error).message, ms: 0, at: Date.now() });
    } finally {
      setBusy(false);
    }
  }

  // Ctrl or Cmd + Enter runs it while you can see it, like in an editor.
  const box = useRef<HTMLDivElement>(null);
  const latest = useRef(run);
  useEffect(() => {
    latest.current = run;
  });
  useEffect(() => {
    let seen = false;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting), { threshold: 0.4 });
    io.observe(box.current!);
    const onKey = (e: KeyboardEvent) => {
      if (!seen || e.key !== "Enter" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      latest.current();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={box} data-tone="violet" className="panel grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="min-w-0">
        <div role="group" aria-label="Example" className="panel-head gap-1 overflow-x-auto whitespace-nowrap">
          {snippets.map((x, i) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={i === at}
              onClick={() => setAt(i)}
              className="h-8 rounded-[8px] px-3 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-tone/12 aria-pressed:text-tone pointer-coarse:h-10"
            >
              {x.name}
            </button>
          ))}
        </div>
        <div role="region" tabIndex={0} aria-label="ABAP code" className="shiki-block overflow-x-auto px-5 pt-4 pb-6 font-mono text-[13px] leading-[1.75] focus-visible:outline-none md:px-6 lg:min-h-[400px]" dangerouslySetInnerHTML={{ __html: s.html }} />
      </div>
      <div className="flex min-w-0 flex-col border-border max-lg:border-t lg:border-l">
        <div className="flex flex-1 flex-col lg:min-h-56">
          <div className="panel-head justify-between">
            <p className="label text-dim">{shown ? `${shown.ms} ms` : "Output"}</p>
            <button type="button" onClick={run} disabled={busy} className={cn(primaryButton, "pr-2.5")}>
              {busy ? "Running" : "Run"}
              <kbd aria-hidden className="bg-white/20 text-white max-lg:hidden">{mac ? "⌘" : "Ctrl"} ↵</kbd>
            </button>
          </div>
          <div aria-live="polite" className="flex-1 p-5">
            {shown ? (
              <pre key={shown.at} className="overflow-x-auto font-mono text-[13px] leading-[1.75]">
                {shown.text.split("\n").map((l, i) => (
                  <span key={i} className="enter block" style={{ "--i": i * 0.5 } as CSSProperties}>
                    {l || " "}
                  </span>
                ))}
              </pre>
            ) : (
              <p className="text-[14px] text-dim">{busy ? "Loading the ABAP engine, about 1 MB. Only the first time." : "Press Run."}</p>
            )}
          </div>
          {shown && (
            <Link href={s.link} className="m-5 mt-0 self-start text-[14px] text-muted-foreground underline decoration-foreground/30 underline-offset-4 hover:text-foreground">
              Change the code
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
