"use client";

import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";
import Panel from "./Panel";
import { primaryButton } from "../practice/bits";

type Snippet = { id: string; name: string; code: string; link: string };

/** Real ABAP on the landing page. Nothing is loaded until somebody presses Run. */
export default function RunAbap({ snippets }: { snippets: Snippet[] }) {
  const [at, setAt] = useState(0);
  const [output, setOutput] = useState<{ id: string; text: string; ms: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const s = snippets[at];
  const shown = output?.id === s.id ? output : null;

  async function run() {
    setBusy(true);
    try {
      const { runAbap, warmUp } = await import("@/lib/abap-client");
      await warmUp();
      const r = await runAbap(s.code);
      setOutput({ id: s.id, text: r.error ?? r.output, ms: r.ms });
    } catch (e) {
      setOutput({ id: s.id, text: (e as Error).message, ms: 0 });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel caption="Your browser" meta="no SAP system">
      <div className="flex flex-wrap items-center gap-1 border-b border-border px-3 py-2">
        {snippets.map((x, i) => (
          <button
            key={x.id}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            className={cn("rounded-md px-2.5 py-1.5 font-mono text-[12.5px] text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none", i === at && "bg-hover text-foreground")}
          >
            {x.name}
          </button>
        ))}
        <button type="button" onClick={run} disabled={busy} className={cn(primaryButton, "ml-auto")}>
          <Play aria-hidden className="size-3.5" />
          {busy ? "Running…" : "Run"}
        </button>
      </div>
      <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <pre tabIndex={0} aria-label="ABAP code" className="overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.7] text-prose lg:min-h-[380px]">
          {s.code}
        </pre>
        <div aria-live="polite" className="min-w-0 border-t border-border p-4 lg:border-t-0 lg:border-l">
          <p className="label mb-3 text-dim">Output{shown ? ` · ${shown.ms} ms` : ""}</p>
          {shown ? (
            <pre className="overflow-x-auto font-mono text-[12.5px] leading-[1.7] text-foreground">{shown.text}</pre>
          ) : (
            <p className="font-mono text-[12.5px] leading-relaxed text-dim">{busy ? "Loading the ABAP engine, about 1 MB. Only the first time." : "Press Run."}</p>
          )}
          {shown && (
            <Link href={s.link} className="mt-5 inline-block text-[14px] text-brand hover:underline">
              Change the code →
            </Link>
          )}
        </div>
      </div>
    </Panel>
  );
}
