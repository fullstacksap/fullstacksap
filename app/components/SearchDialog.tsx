"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog } from "@base-ui/react/dialog";
import { Search } from "lucide-react";
import type { SearchItem } from "@/lib/search";
import { cn } from "@/lib/utils";

/** Loaded once, on the first search. */
let index: Promise<SearchItem[]> | null = null;
const loadIndex = () => (index ??= fetch("/search-index.json").then((r) => r.json()).catch(() => ((index = null), [])));

const LIMIT = 24;

/** Every word must match. The start of the title counts most, then a word in the title, then the text. */
function search(items: SearchItem[], query: string): SearchItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const scored: [number, SearchItem][] = [];
  for (const item of items) {
    const title = item.t.toLowerCase();
    const text = item.d.toLowerCase();
    let score = item.w ?? 0;
    for (const w of words) {
      if (title === w) score += 60;
      else if (title.startsWith(w)) score += 30;
      else if (new RegExp(`(^|[^a-z0-9])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(title)) score += 18;
      else if (title.includes(w)) score += 8;
      else if (text.includes(w)) score += 3;
      else {
        score = -1;
        break;
      }
    }
    if (score >= 0) scored.push([score, item]);
  }
  return scored
    .sort((a, b) => b[0] - a[0] || a[1].t.length - b[1].t.length)
    .slice(0, LIMIT)
    .map(([, item]) => item);
}

export default function SearchDialog({ className }: { className?: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<SearchItem[]>([]);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) loadIndex().then(setItems);
  }, [open]);

  const results = useMemo(() => (query.trim() ? search(items, query) : items.filter((i) => i.s)), [items, query]);

  const go = (item?: SearchItem) => {
    if (!item) return;
    setOpen(false);
    setQuery("");
    setActive(0);
    router.push(item.u);
  };

  const move = (to: number) => {
    const next = Math.max(0, Math.min(results.length - 1, to));
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Search"
        className={cn(
          "inline-flex h-9 items-center gap-2 rounded-[9px] px-2.5 text-[13.5px] text-muted-foreground transition-colors hover:bg-hover hover:text-foreground lg:h-8 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          className
        )}
      >
        <Search aria-hidden className="size-4" />
        <span className="hidden xl:inline">Search</span>
        <kbd className="max-xl:hidden">/</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-200 bg-background/70 backdrop-blur-[2px] transition-opacity duration-(--dur-fast) data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup initialFocus={input} className="fixed inset-x-4 top-[10vh] z-200 mx-auto flex max-h-[75vh] max-w-2xl flex-col overflow-hidden rounded-[14px] bg-popover shadow-[0_0_0_1px_var(--border),0_24px_60px_-12px_rgb(0_0_0/0.45)] outline-none transition-[opacity,scale] duration-(--dur-fast) ease-(--ease-out) data-[ending-style]:scale-[0.985] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.985] data-[starting-style]:opacity-0">
          <Dialog.Title className="sr-only">Search fullstackSAP</Dialog.Title>
          <div className="flex items-center gap-3 border-b border-border px-4">
            <Search aria-hidden className="size-4 shrink-0 text-dim" />
            <input
              ref={input}
              role="combobox"
              aria-expanded
              aria-controls="search-results"
              aria-activedescendant={results[active] ? `search-${active}` : undefined}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") go(results[active]);
                if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
                e.preventDefault();
                move(active + (e.key === "ArrowDown" ? 1 : -1));
              }}
              placeholder="A tcode, a word, a lesson, an error"
              className="h-14 min-w-0 flex-1 bg-transparent text-[15px] outline-none placeholder:text-dim"
            />
            <kbd className="max-sm:hidden">esc</kbd>
          </div>
          <ul ref={list} id="search-results" role="listbox" aria-label="Results" className="min-h-0 overflow-y-auto p-2">
            {results.map((r, i) => (
              <li
                key={r.u + r.t}
                id={`search-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => i !== active && setActive(i)}
                onClick={() => go(r)}
                className={cn("grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 rounded-[8px] px-3 py-2", i === active && "bg-hover")}
              >
                <span className="truncate text-[14.5px]">{r.t}</span>
                <span className="label text-[13px] text-dim">{r.k}</span>
                <span className="col-span-2 truncate text-[13px] text-muted-foreground">{r.d}</span>
              </li>
            ))}
          </ul>
          {query.trim() && items.length > 0 && !results.length && <p className="px-5 pb-6 text-[14px] text-muted-foreground">Nothing found. Try one word, or the English term.</p>}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
