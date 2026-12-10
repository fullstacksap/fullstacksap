"use client";

import { useState, type ReactNode } from "react";
import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/magicui/terminal";

/*
 * A real CAP project from the CAP path, runnable on a laptop with Node.js and
 * no SAP account. Keep these files and commands in sync with that lesson.
 */

const k = (s: string) => <span className="text-brand">{s}</span>; // keyword
const t = (s: string) => <span className="text-live">{s}</span>; // type
const c = (s: string) => <span className="text-dim">{s}</span>; // comment / string

const FILES: { name: string; code: ReactNode }[] = [
  {
    name: "db/schema.cds",
    code: (
      <>
        {k("namespace")} my.bookshop;{"\n\n"}
        {k("entity")} Books {"{\n"}
        {"  "}
        {k("key")} ID : {t("Integer")};{"\n"}
        {"  "}title : {t("String")};{"\n"}
        {"  "}stock : {t("Integer")};{"\n"}
        {"}"}
      </>
    ),
  },
  {
    name: "srv/cat-service.cds",
    code: (
      <>
        {k("using")} my.bookshop {k("as")} my {k("from")} {c("'../db/schema'")};{"\n\n"}
        {k("service")} CatalogService {"{\n"}
        {"  "}
        {c("@readonly")} {k("entity")} Books {k("as projection on")} my.Books;{"\n"}
        {"}"}
      </>
    ),
  },
];

function Shell() {
  return (
    <Terminal className="min-h-80">
      <TypingAnimation>$ npm i -g @sap/cds-dk</TypingAnimation>
      <TypingAnimation>$ cds init bookshop &amp;&amp; cd bookshop</TypingAnimation>
      <AnimatedSpan className="text-dim"># add db/schema.cds and srv/cat-service.cds</AnimatedSpan>
      <TypingAnimation>$ cds watch</TypingAnimation>
      <AnimatedSpan className="text-muted-foreground">[cds] - loaded model from 2 file(s)</AnimatedSpan>
      <AnimatedSpan className="text-muted-foreground">
        [cds] - serving CatalogService {"{ path: '/odata/v4/catalog' }"}
      </AnimatedSpan>
      <AnimatedSpan className="text-live">
        [cds] - server listening on {"{ url: 'http://localhost:4004' }"}
      </AnimatedSpan>
      <AnimatedSpan className="text-foreground">
        ✓ An OData service, on your laptop, with no SAP account.
      </AnimatedSpan>
    </Terminal>
  );
}

/** Tabs: the terminal session, then the two files it runs. */
export default function CodeShowcase() {
  const tabs = ["terminal", ...FILES.map((f) => f.name)];
  const [tab, setTab] = useState(tabs[0]);
  const file = FILES.find((f) => f.name === tab);

  return (
    <div>
      <div role="tablist" aria-label="Example project" className="mb-3 flex flex-wrap gap-1.5">
        {tabs.map((name) => (
          <button
            key={name}
            role="tab"
            type="button"
            aria-selected={tab === name}
            onClick={() => setTab(name)}
            className={`rounded-full border px-3 py-1.5 font-mono text-[12px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
              tab === name
                ? "border-foreground/30 bg-card text-foreground"
                : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            {name}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {file ? (
          <div className="min-h-80 overflow-x-auto rounded-xl border border-border bg-card">
            <p className="label border-b border-border px-5 py-3 text-[10px] text-dim">{file.name}</p>
            <pre className="p-5 font-mono text-[13.5px] leading-relaxed">
              <code>{file.code}</code>
            </pre>
          </div>
        ) : (
          <Shell />
        )}
      </div>
    </div>
  );
}
