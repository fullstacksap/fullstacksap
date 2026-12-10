"use client";

import { useState } from "react";
import Link from "next/link";
import { FaGithub } from "react-icons/fa6";
import { SapMark } from "./SapMark";
import SapDiagram from "./SapDiagram";
import CodeShowcase from "./CodeShowcase";
import HeroDots from "./HeroDots";

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-6 font-mono text-[14px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export const REPO_URL = "https://github.com/rffgrayson/sap-portfolio";

/**
 * Landing hero. "SAP" in the headline is the original 3D mark: click it and
 * the system map on the right connects. Click again to reset.
 */
export default function Hero() {
  const [on, setOn] = useState(false);

  return (
    <section className="relative overflow-hidden px-5 pt-28 pb-16 md:px-8 md:pt-32">
      <HeroDots />
      {/* Phone order: headline, intro, map, terminal. Desktop: map in its own sticky column. */}
      <div className="relative mx-auto grid max-w-300 grid-cols-1 gap-x-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <h1 className="text-[clamp(40px,6vw,76px)] leading-[0.98] font-extrabold tracking-[-0.045em]">
            Connecting the dots in<span className="sr-only"> SAP</span>
          </h1>

          <button
            type="button"
            aria-pressed={on}
            aria-label={on ? "SAP: disconnect the system map" : "SAP: connect the system map"}
            onClick={() => setOn((v) => !v)}
            className="mt-5 mb-10 block w-[68%] max-w-105 cursor-pointer rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <SapMark lit={on} />
          </button>
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-2">
          <p className="mb-9 max-w-lg text-[18px] leading-relaxed text-muted-foreground">
            A free, open-source path into SAP development. Start at what SAP actually is, then build up to ABAP, CAP,
            integration and BTP, one lesson at a time.
          </p>

          <div className="mb-12 flex flex-wrap gap-3">
            <Link href="/guides/sap-basics" className={`${pill} bg-foreground text-background hover:opacity-85`}>
              Start SAP Basics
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

        <div className="mb-12 min-w-0 lg:sticky lg:top-24 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mb-0 lg:self-start lg:pt-6">
          <SapDiagram on={on} />
        </div>

        <div className="min-w-0 lg:col-start-1 lg:row-start-3">
          <CodeShowcase />
        </div>
      </div>
    </section>
  );
}
