"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useReducedMotion } from "motion/react";
import type { SearchItem } from "@/lib/search";

export type BoardRow = { code: string; name: string; slug: string };

const ROWS = 5;
const CODE = 6;
const NAME = 21;
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const BLANK: BoardRow = { code: "", name: "", slug: "" };

const fit = (s: string, n: number) => s.toUpperCase().slice(0, n).padEnd(n, " ");
const line = (r: BoardRow) => fit(r.code, CODE) + fit(r.name, NAME);

/** One letter: the top and bottom half you see, and the two leaves that fall. */
class Cell {
  private halves: HTMLElement[];
  private queue: string[] = [];
  private busy = false;
  constructor(
    el: HTMLElement,
    private now: string
  ) {
    this.halves = [...el.children] as HTMLElement[];
  }

  /** Runs through a few letters before the right one, like the real thing. */
  show(next: string, wait: number, still: boolean) {
    if (still) {
      this.now = next;
      this.halves[0].textContent = this.halves[1].textContent = next;
      return;
    }
    const last = this.queue.at(-1) ?? this.now;
    if (last === next) return;
    const steps = next === " " ? 1 : 2 + Math.floor(Math.random() * 3);
    this.queue = Array.from({ length: steps - 1 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).concat(next);
    if (!this.busy) {
      this.busy = true;
      setTimeout(() => this.flip(), wait);
    }
  }

  private flip() {
    const next = this.queue.shift();
    if (next === undefined) {
      this.busy = false;
      return;
    }
    const [top, bottom, falling, landing] = this.halves;
    const old = this.now;
    this.now = next;
    falling.textContent = old;
    landing.textContent = next;
    top.textContent = next;
    bottom.textContent = old;
    falling.style.visibility = "visible";
    const ms = this.queue.length ? 42 : 70;
    falling.animate([{ transform: "rotateX(0)" }, { transform: "rotateX(-90deg)" }], { duration: ms, easing: "ease-in" }).onfinish = () => {
      falling.style.visibility = "";
      landing.style.visibility = "visible";
      landing.animate([{ transform: "rotateX(90deg)" }, { transform: "rotateX(0)" }], { duration: ms, easing: "ease-out" }).onfinish = () => {
        landing.style.visibility = "";
        bottom.textContent = next;
        this.flip();
      };
    };
  }
}

/**
 * A departure board for transaction codes. It turns over by itself while you see it.
 * Type what you want to do and it shows the codes for that.
 */
export default function FlapBoard({ rows }: { rows: BoardRow[] }) {
  const still = useReducedMotion() ?? false;
  const board = useRef<HTMLDivElement>(null);
  const cells = useRef<Cell[][]>([]);
  const [shown, setShown] = useState(() => rows.slice(0, ROWS));
  const [query, setQuery] = useState("");
  const index = useRef<Promise<SearchItem[]> | null>(null);
  const words = query.toLowerCase().split(/\s+/).filter(Boolean).join(" ");

  useEffect(() => {
    const lines = [...board.current!.querySelectorAll<HTMLElement>(".flap-row")];
    cells.current = lines.map((l, y) => [...l.querySelectorAll<HTMLElement>(".flap")].map((el, x) => new Cell(el, line(rows[y])[x])));
  }, [rows]);

  useEffect(() => {
    shown.forEach((r, y) => [...line(r)].forEach((c, x) => cells.current[y]?.[x]?.show(c, x * 16 + y * 40, still)));
  }, [shown, still]);

  // Nobody is searching: one line changes every few seconds.
  useEffect(() => {
    if (still || words || !board.current) return;
    let seen = false;
    let next = ROWS;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(board.current);
    const id = setInterval(() => {
      if (!seen || document.hidden || board.current?.matches(":hover, :focus-within")) return;
      const [y, row] = [next % ROWS, rows[next % rows.length]];
      next += 1;
      setShown((old) => old.map((r, i) => (i === y ? row : r)));
    }, 2600);
    return () => {
      clearInterval(id);
      io.disconnect();
    };
  }, [rows, still, words]);

  const load = () => (index.current ??= fetch("/search-index.json").then((r) => r.json() as Promise<SearchItem[]>).then((all) => all.filter((i) => i.k === "Tcode")).catch(() => []));

  async function search(value: string) {
    setQuery(value);
    // "locked" also finds "lock", and "jobs" finds "job".
    const wanted = value.toLowerCase().split(/\s+/).filter(Boolean).map((w) => (w.length > 4 ? w.replace(/(ed|ing|es|s)$/, "") : w));
    if (!wanted.length) return setShown(rows.slice(0, ROWS));
    const score = (i: SearchItem) => {
      const [code, name] = [i.t.toLowerCase(), i.d.split(". ")[0].toLowerCase()];
      let n = 0;
      for (const w of wanted) {
        if (code.startsWith(w)) n += 9;
        else if (name.split(/\W+/).some((x) => x.startsWith(w))) n += 5;
        else if (i.d.toLowerCase().split(/\W+/).some((x) => x.startsWith(w))) n += 2;
      }
      return n;
    };
    const hits = (await load())
      .map((i) => [score(i), i] as const)
      .filter(([n, i]) => n && i.t.length <= CODE)
      .sort((a, b) => b[0] - a[0])
      .slice(0, ROWS)
      .map(([, i]) => ({ code: i.t, name: i.d.split(". ")[0], slug: i.u.split("/").at(-1)! }));
    setShown(Array.from({ length: ROWS }, (_, i) => hits[i] ?? (i || hits.length ? BLANK : { code: "", name: "nothing found", slug: "" })));
  }

  return (
    <div className="w-full">
      <div ref={board} className="flaps">
        {shown.map((r, y) => {
          const letters = [...line(rows[y])].map((c, x) => (
            <span key={x} aria-hidden className="flap" data-code={x < CODE || undefined}>
              <span suppressHydrationWarning>{c}</span>
              <span suppressHydrationWarning>{c}</span>
              <span />
              <span />
            </span>
          ));
          letters.splice(CODE, 0, <span key="gap" className="w-2 shrink-0 @max-[520px]:hidden" />);
          return (
            <Link key={y} href={r.slug ? `/reference/tcodes/${r.slug}` : "/reference/tcodes"} aria-label={r.slug ? `${r.code}, ${r.name}` : undefined} aria-hidden={!r.slug || undefined} tabIndex={r.slug ? undefined : -1} className="flap-row">
              {letters}
              <span className="flap-plain min-w-0 truncate">{r.name}</span>
            </Link>
          );
        })}
      </div>
      <label className="mt-5 flex h-11 items-center gap-2.5 rounded-[10px] bg-card px-3.5 text-muted-foreground focus-within:ring-1 focus-within:ring-foreground/45">
        <Search aria-hidden className="size-4 shrink-0 text-dim" />
        <span className="sr-only">What do you want to do in SAP?</span>
        <input
          type="search"
          value={query}
          onFocus={load}
          onChange={(e) => search(e.target.value)}
          placeholder="Search: locked, failed job, stock"
          className="min-w-0 flex-1 bg-transparent text-[14.5px] text-foreground outline-none placeholder:text-dim max-sm:text-[16px] [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
    </div>
  );
}
