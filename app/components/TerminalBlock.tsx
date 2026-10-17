"use client";

import { useState } from "react";

const COMMANDS = [
  "npm add -g @sap/cds-dk",
  "cds init bookshop",
  "cd bookshop && cds watch",
];

/** The free CAP setup, as a copyable terminal snippet. */
export default function TerminalBlock() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(COMMANDS.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable (insecure context or blocked): leave as is */
    }
  }

  return (
    <div className="border border-border bg-card font-mono">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="text-[11px] tracking-[0.14em] text-dim uppercase">
          Learn in your terminal
        </span>
        <button
          type="button"
          onClick={copy}
          className="border border-border px-2.5 py-1 text-[10px] tracking-[0.14em] text-brand uppercase transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>

      <div className="space-y-1 px-4 py-3.5 text-[12.5px] leading-relaxed">
        {COMMANDS.map((c) => (
          <p key={c} className="break-all">
            <span aria-hidden className="mr-2 text-dim select-none">
              $
            </span>
            {c}
          </p>
        ))}
        <p className="pt-1 text-brand">
          <span aria-hidden className="mr-2 select-none">
            &gt;
          </span>
          Your first CAP service, running on localhost.
        </p>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border px-4 py-2.5 text-[10px] tracking-[0.14em] text-dim uppercase">
        <span>CAP</span>
        <span>Local</span>
        <span>Free</span>
        <span>Any laptop + Node.js</span>
      </div>
    </div>
  );
}
