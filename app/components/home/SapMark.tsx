"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { PointerEvent } from "react";
import type { Transition } from "motion/react";
import { motion, useReducedMotion, useSpring } from "motion/react";

import { DX, DY, H, LETTERS, PRESS, VIEW_H, VIEW_W, VIEW_X, VIEW_Y, W } from "./sap-letters";

const FACE_VARIANTS = {
  normal: { x: 0, y: 0 },
  pressed: { x: DX * PRESS, y: -DY * PRESS },
};

// Dashed guide lines through the corners of the word's footprint. The
// horizontals run from the page edge to roughly the width of the headline.
const GUIDE_START = -80;
const GUIDE_END = Math.round(VIEW_W * 1.45);
const GUIDES = [
  `M${GUIDE_START} ${H}L${GUIDE_END} ${H}`,
  `M${GUIDE_START} ${-DY}L${GUIDE_END} ${-DY}`,
];

// Sparks that fly off the block when it lights up.
const SPARKS = Array.from({ length: 14 }, (_, i) => {
  const angle = (i / 14) * Math.PI * 2 + (i % 2 ? 0.12 : -0.08);
  const dist = 150 + ((i * 53) % 90);
  return { angle, dist, delay: (i % 5) * 0.025 };
});

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
};

/**
 * The original mark, from October 2026: "SAP" in blueprint style, seen straight on. Hover to move the blue glow,
 * click to press. Pass `pressed` to hold the press (keyboard activation).
 *
 * Needs `--background` / `--foreground` / `--brand-text` tokens (this repo's
 * globals.css) and Tailwind v4 for the arbitrary-property classes.
 */
export function SapMark({
  onPress,
  className,
  pressed = false,
  lit = false,
}: {
  onPress?: () => void;
  className?: string;
  /** Holds the block pressed in. */
  pressed?: boolean;
  /** Lights the block up like a lamp and throws a burst of sparks. */
  lit?: boolean;
}) {
  const id = useId();
  const ids = {
    hatch: `sap-hatch-${id}`,
    glow: `sap-glow-${id}`,
    wallGlow: `sap-wall-glow-${id}`,
  };

  const ref = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
  const [burst, setBurst] = useState(0);
  const wasLit = useRef(false);
  useEffect(() => {
    if (lit && !wasLit.current && !reduceMotion) setBurst((b) => b + 1);
    wasLit.current = lit;
  }, [lit, reduceMotion]);

  const cx = useSpring(-9999, { stiffness: 300, damping: 30, mass: 0.1 });
  const cy = useSpring(-9999, { stiffness: 300, damping: 30, mass: 0.1 });

  function onPointerMove(e: PointerEvent<SVGSVGElement>) {
    if (reduceMotion || e.pointerType === "touch" || !ref.current) return;
    const ctm = ref.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    cx.set(p.x);
    cy.set(p.y);
  }

  function onPointerLeave() {
    cx.set(-9999);
    cy.set(-9999);
  }

  return (
    <motion.svg
      ref={ref}
      className={[
        "block h-auto w-full touch-manipulation overflow-visible",
        "[--pattern:color-mix(in_oklab,var(--foreground)_12%,var(--background))]",
        "[--guide:color-mix(in_oklab,var(--foreground)_16%,var(--background))]",
        "[--glow:var(--brand-text)]",
        lit
          ? "[--face:color-mix(in_oklab,var(--primary)_26%,var(--background))] [--wallfill:color-mix(in_oklab,var(--primary)_14%,var(--background))] [--wall:color-mix(in_oklab,var(--brand-text)_80%,var(--background))] [--stroke:#fff]"
          : "[--face:var(--background)] [--wallfill:var(--background)] [--wall:color-mix(in_oklab,var(--foreground)_38%,var(--background))] [--stroke:var(--foreground)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        filter: lit
          ? "drop-shadow(0 0 10px rgb(0 112 242 / 0.7)) drop-shadow(0 0 30px rgb(0 112 242 / 0.4))"
          : "drop-shadow(0 0 0 rgb(0 112 242 / 0))",
        transition: reduceMotion ? "none" : "filter 350ms ease",
      }}
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      // Starts pressed so the letters rise into place on load.
      initial={reduceMotion ? "normal" : "pressed"}
      animate={pressed ? "pressed" : "normal"}
      whileTap="pressed"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onTap={() => onPress?.()}
    >
      <defs>
        <pattern
          id={ids.hatch}
          x="0"
          y="0"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-1 1l2 -2M0 10l10 -10M9 11l2 -2"
            stroke="var(--pattern)"
            strokeWidth="1"
          />
        </pattern>

        {/* Front face: white outline, blue around the cursor. Walls: dimmer
            outline that also goes blue near the cursor. */}
        <motion.radialGradient
          id={ids.glow}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" style={{ stopColor: "var(--glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--stroke)" }} />
        </motion.radialGradient>
        <motion.radialGradient
          id={ids.wallGlow}
          cx={cx}
          cy={cy}
          r="200"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" style={{ stopColor: "var(--glow)" }} />
          <stop offset="1" style={{ stopColor: "var(--wall)" }} />
        </motion.radialGradient>
      </defs>

      <g stroke="var(--guide)" strokeWidth="1" strokeDasharray="4 2">
        {GUIDES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {LETTERS.map(({ letter, face, walls }) => (
        <g key={letter}>
          {walls.map(({ key, variants }) => (
            <motion.path
              key={key}
              variants={variants}
              transition={transition}
              fill="var(--wallfill)"
              style={{ transition: "fill 300ms ease" }}
              stroke={`url(#${ids.wallGlow})`}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          ))}

          {/* The hatch sits inside the moving group so it travels with the face. */}
          <motion.g variants={FACE_VARIANTS} transition={transition}>
            <path
              d={face}
              fill="var(--face)"
              fillRule="evenodd"
              style={{ transition: "fill 300ms ease" }}
            />
            <path d={face} fill={`url(#${ids.hatch})`} fillRule="evenodd" />
            <path
              d={face}
              stroke={`url(#${ids.glow})`}
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </motion.g>
        </g>
      ))}

      {burst > 0 && (
        <g key={burst} pointerEvents="none">
          <motion.circle
            cx={W / 2}
            cy={H / 2}
            fill="none"
            stroke="var(--brand-text)"
            strokeWidth={2}
            initial={{ r: 30, opacity: 0.9 }}
            animate={{ r: W * 0.6, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          />
          {SPARKS.map((sp, i) => (
            <motion.circle
              key={i}
              fill="var(--brand-text)"
              initial={{ cx: W / 2, cy: H / 2, r: 4, opacity: 1 }}
              animate={{
                cx: W / 2 + Math.cos(sp.angle) * sp.dist * 1.5,
                cy: H / 2 + Math.sin(sp.angle) * sp.dist,
                r: 0.6,
                opacity: 0,
              }}
              transition={{ duration: 0.75, ease: "easeOut", delay: sp.delay }}
            />
          ))}
        </g>
      )}
    </motion.svg>
  );
}
