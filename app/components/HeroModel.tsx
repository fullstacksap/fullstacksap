"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export type ModelState = "idle" | "connecting" | "connected" | "retracting";

const ICON_SIZE = 52;
const LINE_DURATION = 600; // each link draws over this long
const STEP = 450; // gap between one link starting and the next
const FADE = 500; // nodes dim back / light up over this long

const NODES = [
  { id: "pipo",  icon: "/icon/pipo.png",   label: "PI/PO",       x: 660,  y: 140 },
  { id: "ecc",   icon: "/icon/ecc.png",    label: "SAP ECC",     x: 660,  y: 300 },
  { id: "abap",  icon: "/icon/abap.png",   label: "ABAP Cloud",  x: 660,  y: 460 },
  { id: "cpi",   icon: "/icon/cpi.png",    label: "CPI",         x: 880,  y: 140 },
  { id: "s4",    icon: "/icon/s4hana.png", label: "S/4HANA",     x: 880,  y: 300 },
  { id: "cap",   icon: "/icon/cap.png",    label: "CAP",         x: 880,  y: 460 },
  { id: "fiori", icon: "/icon/fiori.png",  label: "Fiori / UI5", x: 1100, y: 140 },
  { id: "btp",   icon: "/icon/btp.png",    label: "BTP",         x: 1100, y: 300 },
];

// Order = the order the links light up, starting from SAP ECC.
const EDGES = [
  ["ecc", "s4"],
  ["pipo", "cpi"],
  ["abap", "s4"],
  ["cpi", "btp"],
  ["cap", "btp"],
  ["s4", "btp"],
  ["btp", "fiori"],
  ["s4", "fiori"],
].map(([from, to], i) => ({ from, to, delay: i * STEP }));

/** Link order and labels, for the status line in the figure caption. */
export const LINKS = EDGES.map(({ from, to, delay }) => ({
  from: NODES.find((n) => n.id === from)!.label,
  to: NODES.find((n) => n.id === to)!.label,
  delay,
}));

/** How long the connect animation takes. Hero uses this to time its state. */
export const CONNECT_MS = (EDGES.length - 1) * STEP + LINE_DURATION;
export const RETRACT_MS = FADE;
export const STEP_MS = STEP;

/** A node lights when its first link starts (source) or arrives (target). */
const litAt = new Map<string, number>();
for (const { from, to, delay } of EDGES) {
  litAt.set(from, Math.min(litAt.get(from) ?? Infinity, delay));
  litAt.set(to, Math.min(litAt.get(to) ?? Infinity, delay + LINE_DURATION));
}

function getCoords(fromId: string, toId: string) {
  const a = NODES.find((n) => n.id === fromId)!;
  const b = NODES.find((n) => n.id === toId)!;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const r = ICON_SIZE / 2 + 12;
  const ux = dx / dist;
  const uy = dy / dist;
  return {
    x1: a.x + ux * r, y1: a.y + uy * r,
    x2: b.x - ux * r, y2: b.y - uy * r,
  };
}

/**
 * The background architecture diagram. It is driven by `state`: nodes sit
 * dimmed while idle, light up from SAP ECC onwards as the links draw in, and
 * dim back when the state returns to idle. It never animates on its own.
 */
export default function HeroModel({ state }: { state: ModelState }) {
  const reduceMotion = useReducedMotion();
  const on = state === "connecting" || state === "connected";

  // Nodes fade in one by one on first paint, then rest dimmed.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const t = (property: string, ms: number, delay = 0) =>
    reduceMotion ? "none" : `${property} ${ms}ms ease ${delay}ms`;

  return (
    <div>
      <svg
        viewBox="570 90 620 440"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        {/* Lines */}
        {EDGES.map(({ from, to, delay }) => {
          const c = getCoords(from, to);
          return (
            <g key={`${from}-${to}`}>
              <line
                className="hm-line"
                x1={c.x1} y1={c.y1}
                x2={c.x2} y2={c.y2}
                pathLength={1}
                strokeWidth="1"
                fill="none"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: on ? 0 : 1,
                  transition: on
                    ? t("stroke-dashoffset", LINE_DURATION, delay)
                    : t("stroke-dashoffset", FADE),
                }}
              />
            </g>
          );
        })}

        {/* Nodes */}
        {NODES.map((n, i) => (
          <g
            key={n.id}
            className="hm-node-g"
            style={{
              opacity: !ready ? 0 : on ? 1 : 0.38,
              transform: on ? "scale(1)" : "scale(0.94)",
              transformOrigin: `${n.x}px ${n.y}px`,
              transition: on
                ? t("opacity, transform", FADE, litAt.get(n.id) ?? 0)
                : t("opacity, transform", FADE, ready ? 0 : i * 90),
            }}
          >
            <circle
              cx={n.x} cy={n.y}
              r={ICON_SIZE / 2 + 10}
              className="hm-ring"
            />
            <circle
              cx={n.x} cy={n.y}
              r={ICON_SIZE / 2 + 18}
              className="hm-glow"
            />
            <image
              href={n.icon}
              x={n.x - ICON_SIZE / 2}
              y={n.y - ICON_SIZE / 2}
              width={ICON_SIZE}
              height={ICON_SIZE}
            />
            <text
              x={n.x}
              y={n.y + ICON_SIZE / 2 + 22}
              textAnchor="middle"
              className="hm-label"
              fontSize="11"
              fontFamily="Inter,sans-serif"
              fontWeight="500"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
