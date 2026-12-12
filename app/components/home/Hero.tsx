"use client";

import { REPO_URL } from "@/lib/site";
import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { FaGithub } from "react-icons/fa6";
import { SapMark } from "./SapMark";
import SapDiagram from "./SapDiagram";
import CodeWindow from "./CodeWindow";
import { SAP_FLOW } from "./sap-flow-steps";
import HeroDots from "./HeroDots";
import { useSapSound } from "./useSapSound";

/** First-load entrance step (see .enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-6 font-mono text-[14px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";


/**
 * Landing hero. "SAP" in the headline is the original 3D mark: click it and
 * the system map on the right connects. Click again to reset. A short click
 * sound plays on connect and on reset, except under prefers-reduced-motion.
 */
export default function Hero() {
  const [on, setOn] = useState(false);
  const reduceMotion = useReducedMotion();
  const playOn = useSapSound("/sounds/sap-on.mp3");
  const playOff = useSapSound("/sounds/sap-off.mp3");

  const toggle = () => {
    if (!reduceMotion) (on ? playOff : playOn)();
    setOn(!on);
  };

  return (
    <section className="relative overflow-hidden px-5 pt-28 pb-16 md:px-8 md:pt-32 lg:flex lg:h-svh lg:min-h-[640px] lg:items-center lg:pt-16 lg:pb-4">
      <HeroDots />
      {/* Phone order: headline, intro, map, terminal. Desktop: map in its own sticky column. */}
      <div className="relative mx-auto grid w-full max-w-300 grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <h1 style={step(0)} className="enter text-balance text-[clamp(40px,6vw,76px)] leading-[0.98] font-extrabold tracking-[-0.045em] lg:text-[clamp(34px,min(5vw,6.1svh),72px)]">
            Connecting the dots in<span className="sr-only"> SAP</span>
          </h1>

          <button
            type="button"
            aria-pressed={on}
            aria-label={on ? "SAP: disconnect the system map" : "SAP: connect the system map"}
            onClick={toggle}
            style={step(1)}
            className="enter mt-5 mb-10 block w-[68%] max-w-105 cursor-pointer rounded-lg lg:mt-[1.5svh] lg:mb-[3svh] lg:w-[min(60%,29svh)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <SapMark lit={on} />
          </button>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <p style={step(2)} className="enter mb-9 max-w-xl text-[18px] leading-relaxed text-muted-foreground lg:mb-[3svh] lg:text-[17px]">
            A free, open-source path into SAP development. Start at what SAP actually is, then build up to ABAP, CAP,
            integration and BTP, one lesson at a time.
          </p>

          <div style={step(3)} className="enter mb-12 flex flex-wrap gap-3 lg:mb-[3.5svh]">
            <Link href="/guides/sap-basics" className={`${pill} bg-foreground text-background hover:opacity-85`}>
              Get started
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} gap-2 border border-border text-foreground hover:border-foreground/40`}
            >
              <FaGithub aria-hidden className="size-4" />
              Star on GitHub
            </a>
          </div>
        </div>

        <div style={step(2)} className="enter mb-12 min-w-0 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:self-center">
          <SapDiagram on={on} />
        </div>

        <div style={step(4)} className="enter min-w-0 lg:col-start-1 lg:row-start-3">
          <CodeWindow steps={SAP_FLOW} label="From cf login to deployment" />
        </div>
      </div>
    </section>
  );
}
