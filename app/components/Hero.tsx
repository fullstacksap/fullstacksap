"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";
import HeroModel, {
  CONNECT_MS,
  RETRACT_MS,
  type ModelState,
} from "./HeroModel";
import { SapMark } from "./SapMark";

const LEAD = ["Connecting", "the", "dots", "in"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [state, setState] = useState<ModelState>("idle");
  const [keyDown, setKeyDown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = state === "connecting" || state === "connected";

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  useEffect(() => clear, []);

  // idle -> connecting -> connected -> (click) -> retracting -> idle
  const toggle = useCallback(() => {
    clear();
    if (active) {
      if (reduceMotion) return setState("idle");
      setState("retracting");
      timer.current = setTimeout(() => setState("idle"), RETRACT_MS);
    } else {
      if (reduceMotion) return setState("connected");
      setState("connecting");
      timer.current = setTimeout(() => setState("connected"), CONNECT_MS);
    }
  }, [active, reduceMotion]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if ((e.key === "Enter" || e.key === " ") && !e.repeat) setKeyDown(true);
  };
  const releaseKey = () => setKeyDown(false);

  return (
    <section
      id="home"
      className="relative z-5 flex min-h-svh flex-col justify-center px-5 pt-28 pb-16 md:px-10"
    >
      <HeroModel state={state} />

      <div className="relative z-10">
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
              className="block w-[clamp(170px,21vw,280px)] cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background"
            >
              <SapMark pressed={keyDown} />
            </button>
            {/* Drawn with CSS so the hint never lands in the <h1> text. */}
            <span
              aria-hidden="true"
              data-fine={active ? "click to reset" : "click SAP"}
              data-touch={active ? "tap to reset" : "tap SAP"}
              className="sap-hint pointer-events-none absolute bottom-0 left-full ml-5 text-sm font-medium tracking-normal whitespace-nowrap text-brand italic"
            />
          </span>
        </h1>

        <p className="hero-fade mb-8 text-[clamp(16px,1.7vw,20px)] text-muted-foreground italic">
          A working diary, one note at a time.
        </p>

        <div className="hero-fade flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/guides" />}
            className="rounded-full px-6"
          >
            Explore the courses
          </Button>
          <Button
            size="lg"
            variant="ghost"
            nativeButton={false}
            render={<Link href="/labs" />}
            className="rounded-full px-4 text-muted-foreground"
          >
            Experiment with the lab
          </Button>
        </div>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {state === "idle" ? "" : active ? "All modules connected." : "Modules disconnected."}
      </p>
    </section>
  );
}
