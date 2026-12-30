"use client";

import { useState, type ReactNode } from "react";
import Glide from "../Glide";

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
          className="h-11 w-full max-w-md rounded-[10px] bg-surface px-4 text-[14.5px] max-sm:text-[16px] placeholder:text-dim focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        />
        <div role="group" aria-label="Group" className="-ml-2.5 flex flex-wrap">
          {[null, ...groups].map((g) => (
            <button
              key={g ?? "all"}
              type="button"
              aria-pressed={group === g}
              onClick={() => setGroup(g)}
              className="h-8 rounded-[8px] px-2.5 text-[13.5px] text-dim transition-colors first-letter:uppercase hover:text-foreground aria-pressed:bg-hover aria-pressed:text-foreground pointer-coarse:h-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              {g ?? "All"}
            </button>
          ))}
        </div>
      </div>
      <p className="label mt-8 mb-3 text-dim" aria-live="polite">
        {shown.length} of {items.length}
      </p>
      {groups.map((g) => {
        const rows = shown.filter((i) => i.group === g);
        if (!rows.length) return null;
        return (
          <section key={g} className={headings ? "mb-16" : "contents"}>
            {headings && <h3 className="mb-5 text-[15px]">{g}</h3>}
            <Glide className={headings ? undefined : "-mx-3 md:-mx-4"}>
              <ul className={className}>
              {rows.map((i) => (
                <li key={i.key} id={i.key} className="min-w-0 scroll-mt-24">
                  {i.node}
                </li>
              ))}
              </ul>
            </Glide>
          </section>
        );
      })}
      {!shown.length && <p className="py-8 text-[14px] text-muted-foreground">Nothing fits. Try one word less.</p>}
    </>
  );
}
