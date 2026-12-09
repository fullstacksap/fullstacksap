import type { ReactNode } from "react";

/** Browser-ish frame used for previews: a URL-style caption bar, then content. */
export default function Panel({ caption, meta, children }: { caption: string; meta?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="label flex items-center justify-between border-b border-border px-4 py-3 text-[10.5px] text-dim">
        <span>{caption}</span>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
