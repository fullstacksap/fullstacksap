import type { ReactNode } from "react";

/** A card with a name, and sometimes a fact on the right. */
export default function Panel({ caption, meta, children }: { caption: string; meta?: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[26px] border border-border bg-card">
      <div className="flex items-center justify-between gap-4 px-5 pt-4 pb-1 text-[14px] text-dim">
        <span className="font-semibold text-foreground">{caption}</span>
        {meta && <span>{meta}</span>}
      </div>
      {children}
    </div>
  );
}
