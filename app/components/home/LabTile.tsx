"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { Line } from "../labs/IflowLine";

const IflowLine = dynamic(() => import("../labs/IflowLine"));
const STATIONS = ["Sender", "Mapping", "Splitter", "Order number", "JSON", "Login", "Service"];
/** Breaking the login is the most common night call, so that's the first suggestion. */
const LOGIN = 5;

/** The real lab machine, small. A picture stands in until you get near it. */
export default function LabTile() {
  const box = useRef<HTMLDivElement>(null);
  const [line, setLine] = useState<Line | null>(null);
  const [closed, setClosed] = useState(() => STATIONS.map(() => false));
  const broken = closed.indexOf(true);

  useEffect(() => {
    if (!box.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        fetch("/labs/iflow/line.json").then((r) => r.json()).then(setLine).catch(() => {});
      },
      { rootMargin: "300px" }
    );
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  /** One fault at a time: press the same station again and it's repaired. */
  const toggle = (i: number) => setClosed((old) => old.map((c, j) => (j === i ? !c : false)));

  return (
    <div ref={box} className="flex size-full flex-col justify-between">
      {line ? (
        <IflowLine line={line} closed={closed} onGate={toggle} hidden={false} bare />
      ) : (
        <Image src="/labs/iflow.webp" alt="" aria-hidden width={1800} height={840} sizes="(min-width: 1024px) 740px, 100vw" className="mt-15 mb-3 h-auto w-full" />
      )}
      <div className="flex flex-wrap items-center gap-1.5 px-4 pb-4 md:px-5 md:pb-5">
        {STATIONS.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={closed[i]}
            onClick={() => toggle(i)}
            className="h-8 rounded-[8px] px-2.5 text-[13px] text-muted-foreground transition-colors hover:bg-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none aria-pressed:bg-card aria-pressed:text-destructive pointer-coarse:h-10"
          >
            {name}
          </button>
        ))}
        {broken < 0 && line && (
          <button type="button" onClick={() => toggle(LOGIN)} className="ml-auto text-[13px] text-dim hover:text-foreground max-sm:hidden">
            Break one
          </button>
        )}
      </div>
    </div>
  );
}
