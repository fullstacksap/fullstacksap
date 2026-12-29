"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type FilterItem = { key: string; group: string; text: string; node: ReactNode };

/** A long list with a search box and group buttons. Items are rendered on the server, so search engines see all of them. */
export default function FilterList({ items, placeholder, headings = false, className }: { items: FilterItem[]; placeholder: string; headings?: boolean; className?: string }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const groups = [...new Set(items.map((i) => i.group))];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = items.filter((i) => (!group || i.group === group) && words.every((w) => i.text.toLowerCase().includes(w)));

  return (
    <>
      <div className="mb-6 flex flex-col gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-11 w-full max-w-xl rounded-lg border border-border bg-card px-4 text-[15px] placeholder:text-dim focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        />
        <div role="group" aria-label="Group" className="flex flex-wrap gap-2">
          {[null, ...groups].map((g) => (
            <button
              key={g ?? "all"}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className={cn(
                "rounded-full border border-border px-3 py-1 font-mono text-[12.5px] text-muted-foreground capitalize hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                group === g && "border-foreground bg-foreground text-background hover:text-background"
              )}
            >
              {g ?? "All"}
            </button>
          ))}
        </div>
      </div>
      <p className="mb-3 font-mono text-[12.5px] text-dim" aria-live="polite">
        {shown.length} of {items.length}
      </p>
      {groups.map((g) => {
        const rows = shown.filter((i) => i.group === g);
        if (!rows.length) return null;
        return (
          <section key={g} className={headings ? "mb-12" : "contents"}>
            {headings && <h3 className="mb-3 font-mono text-[18px] font-bold">{g}</h3>}
            <ul className={className}>
              {rows.map((i) => (
                <li key={i.key} id={i.key} className="min-w-0 scroll-mt-24">
                  {i.node}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {!shown.length && <p className="py-8 text-[15px] text-muted-foreground">Nothing fits. Try one word less.</p>}
    </>
  );
}
