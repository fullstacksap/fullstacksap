"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { FaGithub } from "react-icons/fa6";
import { REPO_URL } from "@/lib/site";
import CodeWindow from "./CodeWindow";
import HeroDots from "./HeroDots";
import HeroHeadline from "./HeroHeadline";
import RotatingPaths from "./RotatingPaths";
import { SapMark } from "./SapMark";
import SystemMap from "./SystemMap";
import { SAP_FLOW } from "./sap-flow-steps";
import { useSapSound } from "./useSapSound";

const pill =
  "inline-flex h-12 items-center justify-center rounded-full px-6 font-mono text-[14px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

/** First-load entrance step (see .enter in globals.css). */
const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** "SAP" is a switch. Press the letters and the map comes on, starting at S/4HANA. */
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
    <section className="relative overflow-hidden">
      <HeroDots />
      <div className="shell relative grid grid-cols-[minmax(0,1fr)] items-center gap-x-10 gap-y-14 pt-24 lg:min-h-[min(100svh,900px)] lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:pt-20 lg:pb-6 xl:gap-x-16 xl:grid-cols-[minmax(0,31rem)_minmax(0,1fr)]">
        <div className="@container">
          <HeroHeadline />
          <button
            type="button"
            aria-pressed={on}
            aria-label="SAP: switch the system map on or off"
            onClick={toggle}
            style={step(1)}
            className="enter mt-5 block w-[min(70vw,17.5rem)] cursor-pointer rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <SapMark lit={on} />
          </button>
          <p style={step(2)} className="enter mt-6 max-w-[31rem] text-[16.5px] leading-relaxed text-pretty text-muted-foreground">
            A free, open-source path into SAP, one lesson at a time. Start at what SAP actually is, then learn{" "}
            <RotatingPaths />
          </p>
          <div style={step(3)} className="enter mt-6 flex flex-wrap gap-3">
            <Link href="/guides/sap-basics" className={`${pill} bg-foreground text-background hover:opacity-85`}>
              Get started
            </Link>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} gap-2 border border-border bg-background text-foreground hover:border-foreground/40`}
            >
              <FaGithub aria-hidden className="size-4" />
              Star on GitHub
            </a>
          </div>
          <div style={step(4)} className="enter mt-7">
            <CodeWindow steps={SAP_FLOW} label="From cf login to a RAP service" />
          </div>
        </div>
        <div style={step(2)} className="enter">
          <SystemMap on={on} />
        </div>
      </div>
    </section>
  );
}
