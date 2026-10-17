"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export type ModelState = "idle" | "connecting" | "connected" | "retracting";

const ICON_SIZE = 52;
const LINE_DURATION = 600; // every link draws over this long, all at once
const FADE = 500; // nodes dim back / light up over this long

/*
 * Grid (x: 660 / 880 / 1100, y: 140 / 300 / 460)
 *
 *   PI/PO    CPI      Fiori / UI5
 *   SAP ECC  S/4HANA  BTP
 *   ABAP     RAP      CAP
 */
const NODES = [
  { id: "pipo",  icon: "/icon/pipo.png",   label: "PI/PO",       x: 660,  y: 140 },
  { id: "ecc",   icon: "/icon/ecc.png",    label: "SAP ECC",     x: 660,  y: 300 },
  { id: "abap",  icon: "/icon/abap.png",   label: "ABAP",        x: 660,  y: 460 },
  { id: "cpi",   icon: "/icon/cpi.png",    label: "CPI",         x: 880,  y: 140 },
  { id: "s4",    icon: "/icon/s4hana.png", label: "S/4HANA",     x: 880,  y: 300 },
  // TODO: add /public/icon/rap.png (a simple "RAP" mark works until you have an icon)
  { id: "rap",   icon: "/icon/rap.png",    label: "RAP",         x: 880,  y: 460 },
  { id: "fiori", icon: "/icon/fiori.png",  label: "Fiori / UI5", x: 1100, y: 140 },
  { id: "btp",   icon: "/icon/btp.png",    label: "BTP",         x: 1100, y: 300 },
  { id: "cap",   icon: "/icon/cap.png",    label: "CAP",         x: 1100, y: 460 },
];

type EdgeType = "integration" | "development" | "migration";

/*
 * integration  dashed, moving  systems talking to each other
 * development  solid, teal     what you build with (ABAP, RAP, CAP)
 * migration    solid, SAP blue moves over time (ECC to S/4, PI/PO to CPI)
 *
 * Direction matters for the moving dots: they flow from `from` to `to`.
 */
const EDGES: { from: string; to: string; type: EdgeType }[] = [
  { from: "ecc",  to: "pipo",  type: "integration" },
  { from: "pipo", to: "s4",    type: "integration" },
  { from: "cpi",  to: "s4",    type: "integration" },
  { from: "s4",   to: "btp",   type: "integration" },
  { from: "s4",   to: "fiori", type: "integration" },
  { from: "btp",  to: "fiori", type: "integration" },
  { from: "cpi",  to: "btp",   type: "integration" },
  { from: "ecc",  to: "s4",    type: "migration" },
  { from: "pipo", to: "cpi",   type: "migration" },
  { from: "abap", to: "ecc",   type: "development" },
  { from: "abap", to: "s4",    type: "development" },
  { from: "abap", to: "rap",   type: "development" },
  { from: "rap",  to: "s4",    type: "development" },
  { from: "rap",  to: "btp",   type: "development" },
  { from: "cap",  to: "btp",   type: "development" },
];

// Tints stay close to the base blue. Tweak these to taste.
const TINT: Record<EdgeType, string> = {
  integration: "#4b8ad1", // lighter blue so thin dashes stay visible
  development: "#3f9aa8", // muted teal
  migration: "#0070F2",   // SAP Horizon blue
};

// One dash period in pathLength units (dash 0.04 + gap 0.03). Looping the
// dash offset by exactly one period makes the flow seamless.
const FLOW_DASH = "0.04 0.03";
const FLOW_PERIOD = 0.07;
const FLOW_MS = 2600; // one dash-spacing every ~2.6s: slow, sits behind the hero text

/** Link labels, for the status line in the figure caption. */
export const LINKS = EDGES.map(({ from, to, type }) => ({
  from: NODES.find((n) => n.id === from)!.label,
  to: NODES.find((n) => n.id === to)!.label,
  type,
  delay: 0,
}));

export const LINK_COUNT = EDGES.length;

/** How long the connect animation takes. Hero uses this to time its state. */
export const CONNECT_MS = LINE_DURATION;
export const RETRACT_MS = FADE;
/** Links no longer run in sequence; kept so existing imports don't break. */
export const STEP_MS = LINE_DURATION;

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
 * dimmed while idle, then everything lights up and all links draw in
 * together. It dims back when the state returns to idle. It never animates
 * on its own.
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
      <style>{`@keyframes hm-flow { to { stroke-dashoffset: -${FLOW_PERIOD}; } }`}</style>
      <svg
        viewBox="595 88 570 440"
        className="block h-auto w-full"
        aria-hidden="true"
      >
        {/* Lines */}
        {EDGES.map(({ from, to, type }) => {
          const c = getCoords(from, to);
          const solid = type !== "integration";
          const flows = type === "integration";
          return (
            <g key={`${from}-${to}`}>
              <line
                x1={c.x1} y1={c.y1}
                x2={c.x2} y2={c.y2}
                pathLength={1}
                stroke={TINT[type]}
                strokeWidth="1"
                fill="none"
                style={
                  solid
                    ? {
                        // solid lines draw in along their length
                        strokeDasharray: 1,
                        strokeDashoffset: on ? 0 : 1,
                        transition: t(
                          "stroke-dashoffset",
                          on ? LINE_DURATION : FADE
                        ),
                      }
                    : {
                        // dashed lines can't use that trick, so they fade in
                        strokeDasharray: FLOW_DASH,
                        opacity: on ? 1 : 0,
                        transition: t("opacity", on ? LINE_DURATION : FADE),
                        // integration dashes drift once connected, never when idle
                        animation:
                          flows && on && !reduceMotion
                            ? `hm-flow ${FLOW_MS}ms linear infinite`
                            : "none",
                      }
                }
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
                ? t("opacity, transform", FADE)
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