import type { ReactNode } from "react";
import { highlight } from "@/lib/highlight";
import CopyButton from "./CopyButton";

const NAMES: Record<string, string> = { abap: "ABAP", bash: "Terminal", cds: "CDS", csv: "CSV", groovy: "Groovy", html: "HTML", js: "JavaScript", json: "JSON", markdown: "Markdown", properties: "Properties", python: "Python", ts: "TypeScript", xml: "XML", yaml: "YAML" };

/** A code block in a lesson or post: coloured on the server, with its language and a copy button. */
export default async function CodeBlock({ children }: { children?: ReactNode }) {
  const child = (children as { props?: { className?: string; children?: ReactNode } } | undefined)?.props;
  const lang = /language-(\w+)/.exec(child?.className ?? "")?.[1] ?? "";
  const code = String(child?.children ?? "").replace(/\n$/, "");
  const html = await highlight(code, lang);
  return (
    <div className="my-7 overflow-hidden rounded-[18px] border border-border bg-card">
      <div className="flex items-center justify-between pt-2 pr-2 pl-5 text-[14px] text-dim">
        <span>{NAMES[lang] ?? ""}</span>
        <CopyButton text={code} />
      </div>
      <div role="region" aria-label={`${NAMES[lang] ?? "Text"} example`} tabIndex={0} className="shiki-block overflow-x-auto px-5 pt-1 pb-5 font-mono text-[14px] leading-[1.7] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}
