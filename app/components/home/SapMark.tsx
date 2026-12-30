"use client";

import { useId, useRef } from "react";
import type { PointerEvent } from "react";
import type { Transition } from "motion/react";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";
import { DX, DY, LETTERS, PRESS, VIEW_H, VIEW_W, VIEW_X, VIEW_Y } from "./sap-letters";

const FACE_VARIANTS = {
  normal: { x: 0, y: 0 },
  pressed: { x: DX * PRESS, y: -DY * PRESS },
};

const transition: Transition = {
  type: "spring",
  mass: 0.5,
  damping: 18,
  stiffness: 200,
};

/**
 * "SAP" as a drawing that turns into an object. Off, it's a line drawing with a hatched face, and
 * the lines turn blue near the pointer. On, the block is filled: the face in SAP blue, the top lit
 * and the side in shade. Pressing it sinks the face into the block.
 */
export function SapMark({ onPress, className, lit = false }: { onPress?: () => void; className?: string; lit?: boolean }) {
  const id = useId();
  const [hatch, glow, wallGlow] = [`sap-hatch-${id}`, `sap-glow-${id}`, `sap-wall-glow-${id}`];
  const ref = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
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

  const paint = { transition: reduceMotion ? "none" : "fill 260ms, stroke 260ms, opacity 260ms" };

  return (
    <motion.svg
      ref={ref}
      className={cn("block h-auto w-full touch-manipulation overflow-visible [--line:var(--foreground)] [--wall:color-mix(in_oklab,var(--foreground)_36%,var(--background))]", className)}
      viewBox={`${VIEW_X} ${VIEW_Y} ${VIEW_W} ${VIEW_H}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      // Starts pressed so the letters rise into place on load.
      initial={reduceMotion ? "normal" : "pressed"}
      animate="normal"
      whileTap="pressed"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onTap={() => onPress?.()}
    >
      <defs>
        <pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M-1 1l2 -2M0 8l8 -8M7 9l2 -2" stroke="var(--foreground)" strokeOpacity="0.13" />
        </pattern>
        <motion.radialGradient id={glow} cx={cx} cy={cy} r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--signal)" }} />
          <stop offset="1" style={{ stopColor: "var(--line)" }} />
        </motion.radialGradient>
        <motion.radialGradient id={wallGlow} cx={cx} cy={cy} r="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" style={{ stopColor: "var(--signal)" }} />
          <stop offset="1" style={{ stopColor: "var(--wall)" }} />
        </motion.radialGradient>
      </defs>

      {LETTERS.map(({ letter, face, walls }) => (
        <g key={letter} strokeLinejoin="round">
          {walls.map(({ key, top, variants }) => {
            const fill = lit ? (top ? "#6cb0ff" : "#004a9f") : "var(--background)";
            return <motion.path key={key} variants={variants} transition={transition} fill={fill} stroke={lit ? fill : `url(#${wallGlow})`} style={paint} />;
          })}
          {/* The hatch is inside the moving group, so it travels with the face. */}
          <motion.g variants={FACE_VARIANTS} transition={transition}>
            <path d={face} fillRule="evenodd" fill={lit ? "#0070f2" : "var(--background)"} style={paint} />
            <path d={face} fillRule="evenodd" fill={`url(#${hatch})`} style={{ ...paint, opacity: lit ? 0 : 1 }} />
            <path d={face} stroke={lit ? "#0070f2" : `url(#${glow})`} style={paint} />
          </motion.g>
        </g>
      ))}
    </motion.svg>
  );
}
