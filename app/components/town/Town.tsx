"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { useSapSound } from "../home/useSapSound";
import { DOORS } from "./doors";
import type { Town as Scene } from "./scene";

/** Where the middle of the town sits on wide screens: the headline has the left side. */
const WIDE_FOCUS = 0.67;
const WAKE = 1500;

/**
 * The 3D paper town of the landing page. A picture shows first, then three.js loads and takes over.
 * Click the letters and the power goes on or off. Click a building and you're there.
 * It stops when it's off screen, stands still with reduced motion, and stays a picture without WebGL.
 */
export default function Town({ className }: { className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const pills = useRef(new Map<string, HTMLElement>());
  const touched = useRef(false);
  const [ready, setReady] = useState(false);
  const [on, setOn] = useState(false);
  const [near, setNear] = useState<string | null>(null);
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const still = useReducedMotion() ?? false;
  const playOn = useSapSound("/sounds/sap-on.mp3");
  const playOff = useSapSound("/sounds/sap-off.mp3");
  const dark = resolvedTheme !== "light";

  useEffect(() => {
    const [wrap, node] = [box.current, canvas.current];
    if (!wrap || !node) return;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saver) return;
    let gone = false;
    let town: Scene | null = null;
    let stop = () => {};

    async function start() {
      const { createTown } = await import("./scene");
      if (gone || !wrap || !node) return;
      try {
        town = createTown(node, { still });
      } catch {
        return; // no WebGL: the picture stays
      }
      scene.current = town;
      town.theme(document.documentElement.classList.contains("dark"));
      town.labels((id, x, y) => {
        const pill = pills.current.get(id);
        if (pill) pill.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -100%)`;
      });
      const wide = window.matchMedia("(min-width: 1024px)");
      const size = () => town?.resize(wrap.clientWidth, wrap.clientHeight, wide.matches ? WIDE_FOCUS : 0.5);
      let seen = true;
      const go = () => town?.run(seen && !document.hidden);
      const ro = new ResizeObserver(size);
      const io = new IntersectionObserver(([e]) => {
        seen = e.isIntersecting;
        go();
      });
      ro.observe(wrap);
      io.observe(wrap);
      document.addEventListener("visibilitychange", go);
      size();
      go();
      setReady(true);
      // Nobody has to find the switch: the town wakes up by itself.
      const wake = setTimeout(() => !touched.current && setOn(true), still ? 0 : WAKE);
      stop = () => {
        clearTimeout(wake);
        ro.disconnect();
        io.disconnect();
        document.removeEventListener("visibilitychange", go);
        town?.dispose();
        scene.current = null;
      };
    }

    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 200));
    idle(() => void start());
    return () => {
      gone = true;
      stop();
    };
  }, [still]);

  useEffect(() => scene.current?.power(on), [on, ready]);
  useEffect(() => scene.current?.theme(dark), [dark, ready]);

  const toggle = useCallback(() => {
    touched.current = true;
    if (!still) (on ? playOff : playOn)();
    setOn(!on);
  }, [on, still, playOn, playOff]);

  const at = (e: PointerEvent<HTMLCanvasElement> | React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return scene.current?.pointer(e.clientX - r.left, e.clientY - r.top) ?? null;
  };

  return (
    <div ref={box} style={{ "--focus": WIDE_FOCUS } as CSSProperties} className={cn("town", className)}>
      {/* eslint-disable @next/next/no-img-element -- two themes, one of them hidden: lazy loading fetches only the one you see */}
      <img src="/town/town-night.webp" alt="" aria-hidden loading="lazy" className={cn("town-picture hidden dark:block", ready && "opacity-0")} />
      <img src="/town/town-day.webp" alt="" aria-hidden loading="lazy" className={cn("town-picture dark:hidden", ready && "opacity-0")} />
      <canvas
        ref={canvas}
        aria-hidden
        onPointerMove={(e) => e.pointerType === "mouse" && setNear(at(e))}
        onPointerLeave={() => setNear(null)}
        onClick={(e) => {
          const hit = at(e);
          if (hit === "sap") toggle();
          const door = DOORS.find((d) => d.id === hit);
          if (door) router.push(door.href);
        }}
        className={cn("absolute inset-0 size-full touch-pan-y transition-opacity duration-500", ready ? "opacity-100" : "opacity-0", near && "cursor-pointer")}
      />
      <ul aria-label="Places in the town" className={cn("pointer-events-none absolute inset-0 transition-opacity duration-700 max-lg:hidden", ready ? "opacity-100" : "opacity-0")}>
        {DOORS.map((d) => (
          <li
            key={d.id}
            ref={(el) => {
              if (el) pills.current.set(d.id, el);
              else pills.current.delete(d.id);
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <Link href={d.href} data-near={near === d.id || undefined} className="town-sign">
              {d.label}
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" role="switch" aria-checked={on} onClick={toggle} className={cn("town-switch", !ready && "invisible")}>
        <span aria-hidden className="town-lever">
          <span />
        </span>
        {on ? "SAP is on" : "Switch SAP on"}
      </button>
    </div>
  );
}
