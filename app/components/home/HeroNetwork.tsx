"use client";

import { createRef, useState, type RefObject } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { SapMark } from "./SapMark";

type NodeId =
  "pipo" | "cpi" | "fiori" | "ecc" | "btp" | "abap" | "rap" | "s4" | "cap";

/** Nine pieces of SAP, placed around the mark (x/y in % of the stage). */
const NODES: {
  id: NodeId;
  label: string;
  icon: string;
  x: number;
  y: number;
}[] = [
  { id: "pipo", label: "PI/PO", icon: "/icon/pipo.png", x: 12, y: 12 },
  { id: "cpi", label: "CPI", icon: "/icon/cpi.png", x: 50, y: 4 },
  { id: "fiori", label: "Fiori / UI5", icon: "/icon/fiori.png", x: 88, y: 12 },
  { id: "ecc", label: "SAP ECC", icon: "/icon/ecc.png", x: 8, y: 50 },
  { id: "btp", label: "BTP", icon: "/icon/btp.png", x: 92, y: 50 },
  { id: "abap", label: "ABAP", icon: "/icon/abap.png", x: 12, y: 88 },
  { id: "s4", label: "S/4HANA", icon: "/icon/s4hana.png", x: 37, y: 95 },
  { id: "rap", label: "RAP", icon: "/icon/rap.png", x: 63, y: 95 },
  { id: "cap", label: "CAP", icon: "/icon/cap.png", x: 88, y: 88 },
];

/**
 * The hero centrepiece: a big blueprint "SAP" with the systems around it.
 * Idle, the systems sit dimmed. Click SAP and it lights up and beams connect
 * every system to it. Click again to reset.
 */
export default function HeroNetwork() {
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [stage] = useState(() => createRef<HTMLDivElement>());
  const [hub] = useState(() => createRef<HTMLDivElement>());
  const [refs] = useState(
    () =>
      Object.fromEntries(
        NODES.map((n) => [n.id, createRef<HTMLDivElement>()]),
      ) as Record<NodeId, RefObject<HTMLDivElement | null>>,
  );

  return (
    <div>
      <div
        ref={stage}
        className="relative mx-auto aspect-square w-full max-w-170 sm:aspect-[5/4]"
      >
        {/* Beams sit under the mark so they look like they come out of it. */}
        {on &&
          NODES.map((n, i) => (
            <AnimatedBeam
              key={n.id}
              containerRef={stage}
              fromRef={hub}
              toRef={refs[n.id]}
              curvature={n.y < 50 ? -30 : n.y > 50 ? 30 : 0}
              duration={3 + (i % 3)}
              delay={i * 0.15}
              pathColor="var(--brand-text)"
              pathOpacity={0.35}
              pathWidth={1.5}
              gradientStartColor="#4c9aff"
              gradientStopColor="#0070f2"
              still={!!reduced}
            />
          ))}

        <div
          ref={hub}
          aria-hidden
          className="absolute top-1/2 left-1/2 size-1 -translate-1/2"
        />

        <button
          type="button"
          aria-pressed={on}
          aria-label={
            on ? "Disconnect the SAP systems" : "Connect the SAP systems"
          }
          onClick={() => setOn((v) => !v)}
          className={`absolute top-1/2 left-1/2 z-10 w-[62%] -translate-1/2 cursor-pointer rounded-lg transition-opacity duration-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
            on ? "opacity-100" : "opacity-70 hover:opacity-100"
          }`}
        >
          <SapMark lit={on} />
        </button>

        {NODES.map((n, i) => (
          <div
            key={n.id}
            className="absolute z-20 flex -translate-1/2 flex-col items-center gap-1.5"
            style={{
              left: `${n.x}%`,
              top: `${n.y}%`,
              opacity: on ? 1 : 0.35,
              transform: `translate(-50%, -50%) scale(${on ? 1 : 0.92})`,
              transition: reduced
                ? "none"
                : `opacity 500ms ease ${on ? i * 60 : 0}ms, transform 500ms ease ${on ? i * 60 : 0}ms`,
            }}
          >
            <div
              ref={refs[n.id]}
              className={`grid size-11 place-items-center rounded-xl border bg-white p-1.5 shadow-sm md:size-14 ${
                on ? "border-brand/50" : "border-border"
              }`}
            >
              <Image
                src={n.icon}
                alt=""
                width={56}
                height={56}
                className="size-full object-contain"
              />
            </div>
            <span className="label text-[9.5px] whitespace-nowrap text-muted-foreground">
              {n.label}
            </span>
          </div>
        ))}
      </div>
      <p
        aria-live="polite"
        className={`label mt-4 text-center text-[10.5px] transition-colors ${
          on ? "text-dim" : "text-brand"
        }`}
      >
        {on
          ? `${NODES.length} systems connected · click to reset`
          : "↑ Click SAP to connect the dots"}
      </p>
    </div>
  );
}
