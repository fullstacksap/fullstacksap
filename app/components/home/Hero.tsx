"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { SapMark } from "./SapMark";
import SystemMap from "./SystemMap";
import { WIDE, route } from "./system-map";
import { useSapSound } from "./useSapSound";

/** First-load entrance step (see .enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * "SAP" is a switch. Press the letters and a signal runs down the wire to S/4HANA, and from there
 * through the map. The wire is measured, because it joins two columns that move with the window.
 */
export default function Hero({ lessons }: { lessons: number }) {
  const [on, setOn] = useState(false);
  const [wire, setWire] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLButtonElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const playOn = useSapSound("/sounds/sap-on.mp3");
  const playOff = useSapSound("/sounds/sap-off.mp3");

  useEffect(() => {
    const [r, m, s] = [root.current, mark.current, map.current];
    if (!r || !m || !s) return;
    const measure = () => {
      const [o, a, b] = [r, m, s].map((el) => el.getBoundingClientRect());
      if (b.left < a.right) return setWire(""); // one column: no room for a wire
      const k = b.width / WIDE.size[0];
      const x = (n: number) => Math.round(b.left - o.left + n * k) + 0.5;
      const y = (n: number) => Math.round(b.top - o.top + n * k) + 0.5;
      const from = Math.round(a.top - o.top + a.height * 0.55) + 0.5;
      const turn = Math.round(b.left - o.left - 28) + 0.5;
      setWire(route([[a.right - o.left + 14, from], [turn, from], [turn, y(330)], [x(352), y(330)], [x(352), y(254) + 22]], 10));
    };
    measure();
    const ro = new ResizeObserver(measure);
    [r, m, s].forEach((el) => ro.observe(el));
    return () => ro.disconnect();
  }, []);

  const toggle = () => {
    if (!reduceMotion) (on ? playOff : playOn)();
    setOn(!on);
  };

  return (
    <section className="shell pt-28 lg:flex lg:min-h-[min(100svh,860px)] lg:items-center lg:pt-14">
      <div ref={root} className="relative grid w-full grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-14 lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] xl:gap-x-20 xl:grid-cols-[minmax(0,25rem)_minmax(0,1fr)]">
        {wire && (
          <svg aria-hidden className="hero-wire max-lg:hidden" data-on={on || undefined}>
            <path d={wire} className="wire" />
            <path d={wire} pathLength={100} className="current" />
          </svg>
        )}
        <div className="relative">
          <h1 style={step(0)} className="enter text-[clamp(32px,3.4vw,42px)] leading-[1.1]">
            Connecting the dots in <span className="sr-only">SAP</span>
          </h1>
          <button
            ref={mark}
            type="button"
            aria-pressed={on}
            aria-label="SAP: switch the system map on or off"
            onClick={toggle}
            style={step(1)}
            className="enter mt-7 block w-[min(76vw,19rem)] cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <SapMark lit={on} />
          </button>
          <p style={step(2)} className="enter mt-9 max-w-[24rem] text-[16px] leading-relaxed text-pretty text-muted-foreground">
            {lessons} free lessons, from what SAP is to code that runs. The ABAP on this page already does.
          </p>
          <div style={step(3)} className="enter mt-7 flex gap-2.5">
            <Link href="/guides/sap-basics" className="btn focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none">
              Start from zero
            </Link>
            <Link href="/practice" className="btn-quiet focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              Write some ABAP
            </Link>
          </div>
        </div>
        <div ref={map} style={step(2)} className="enter">
          <SystemMap on={on} />
        </div>
      </div>
    </section>
  );
}
