"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import HeroModel, {
  CONNECT_MS,
  LINKS,
  RETRACT_MS,
  STEP_MS,
  type ModelState,
} from "./HeroModel";
import { SapMark } from "./SapMark";
import TerminalBlock from "./TerminalBlock";

const LEAD = ["Connecting", "the", "dots", "in"];

const mono = "font-mono uppercase tracking-[0.14em]";

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute size-3 border-primary ${className}`}
    />
  );
}

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState<ModelState>("idle");
  const [link, setLink] = useState(-1); // link currently drawing, for the caption
  const [keyDown, setKeyDown] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const active = state === "connecting" || state === "connected";

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clear, []);

  // idle -> connecting -> connected -> (click) -> retracting -> idle
  const toggle = useCallback(() => {
    clear();
    if (active) {
      setLink(-1);
      if (reduceMotion) return setState("idle");
      setState("retracting");
      timers.current.push(setTimeout(() => setState("idle"), RETRACT_MS));
    } else {
      if (reduceMotion) {
        setLink(LINKS.length - 1);
        return setState("connected");
      }
      setState("connecting");
      LINKS.forEach((_, i) =>
        timers.current.push(setTimeout(() => setLink(i), i * STEP_MS))
      );
      timers.current.push(setTimeout(() => setState("connected"), CONNECT_MS));
    }
  }, [active, reduceMotion]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) setKeyDown(true);
  };
  const releaseKey = () => setKeyDown(false);

  const status =
    state === "connecting" && link >= 0
      ? `Linking · ${LINKS[link].from} → ${LINKS[link].to}`
      : state === "connected"
        ? `Connected · ${LINKS.length} links`
        : "Idle · click SAP to connect";

  return (
    <section
      id="home"
      className="relative z-5 flex min-h-svh flex-col px-5 pt-24 pb-12 md:px-10"
    >
      {/* figure strip */}
      <div
        className={`hero-fade mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-[11px] text-dim ${mono}`}
      >
        <span>FIG_000 · Full Stack SAP · 2026</span>
        <span className="text-brand">Learning in public</span>
      </div>

      <div className="mx-auto grid w-full max-w-350 flex-1 items-center gap-12 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-10">
        <div>
          <h1 className="mb-8 max-w-160 text-[clamp(38px,6vw,64px)] leading-none font-extrabold tracking-[-0.03em]">
            {LEAD.map((w, i) => (
              <Fragment key={w}>
                <span
                  className="hero-word"
                  style={{ animationDelay: `${0.1 + i * 0.07}s` }}
                >
                  {w}
                </span>{" "}
              </Fragment>
            ))}
            {/* The graphic is decorative; the word lives in the heading text. */}
            <span className="sr-only">SAP</span>
            <span className="hero-fade relative mt-5 block w-fit">
              <button
                type="button"
                aria-pressed={active}
                aria-label="Connect the SAP modules"
                onClick={toggle}
                onKeyDown={onKeyDown}
                onKeyUp={releaseKey}
                onBlur={releaseKey}
                className="block w-[clamp(170px,21vw,280px)] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background"
              >
                <SapMark pressed={keyDown || active} lit={active} />
              </button>
              {/* Drawn with CSS so the hint never lands in the <h1> text. */}
              <span
                aria-hidden="true"
                data-fine={active ? "click to reset" : "click here"}
                data-touch={active ? "tap to reset" : "tap SAP"}
                className={`sap-hint pointer-events-none absolute bottom-0 left-full ml-5 text-[11px] whitespace-nowrap text-brand ${mono}`}
              />
            </span>
          </h1>

          <p className="hero-fade mb-7 text-[clamp(16px,1.7vw,20px)] text-muted-foreground italic">
            A working diary, one note at a time.
          </p>

          <div className="hero-fade mb-4 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Button
              size="lg"
              nativeButton={false}
              render={<Link href="/guides" />}
              className={`h-11 w-full rounded-none text-[11.5px] ${mono}`}
            >
              Explore the courses
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href="https://github.com/rffgrayson"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              className={`h-11 w-full rounded-none text-[10.5px] ${mono}`}
            >
              Follow me on GitHub (rffgrayson)
            </Button>
          </div>

          <div className="hero-fade max-w-xl">
            <TerminalBlock />
          </div>
        </div>

        {/* the figure */}
        <figure className="hero-fade min-w-0" aria-label="How the SAP modules connect">
          <div className="relative border border-border bg-card/40 p-4 sm:p-5">
            <Corner className="-top-px -left-px border-t border-l" />
            <Corner className="-top-px -right-px border-t border-r" />
            <Corner className="-bottom-px -left-px border-b border-l" />
            <Corner className="-right-px -bottom-px border-r border-b" />

            <div
              className={`mb-3 flex items-center justify-between gap-3 text-[10px] text-dim ${mono}`}
            >
              <span> · How the modules connect</span>
              <span className="hidden text-brand sm:inline">ECC → S/4 → BTP</span>
            </div>

            <HeroModel state={state} />

            <figcaption
              className={`mt-3 border-t border-border pt-3 text-[10.5px] text-muted-foreground ${mono}`}
              aria-hidden="true"
            >
              <span className="mr-2 text-brand">●</span>
              {status}
            </figcaption>
          </div>
        </figure>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {state === "idle" ? "" : active ? "All modules connected." : "Modules disconnected."}
      </p>
    </section>
  );
}
