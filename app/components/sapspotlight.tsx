"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "motion/react";

// 5x5 bitmaps. "#" = block.
const LETTERS: Record<string, string[]> = {
  S: [".####", "#....", ".###.", "....#", "####."],
  A: [".###.", "#...#", "#####", "#...#", "#...#"],
  P: ["####.", "#...#", "####.", "#....", "#...."],
};

const WORD = "SAP";
const SIZE = 20; // block edge
const HEIGHT = 10; // extrusion depth
const A = SIZE * Math.cos(Math.PI / 6);
const B = SIZE * 0.5;

const cells: { i: number; j: number }[] = [];
let offset = 0;
for (const ch of WORD) {
  LETTERS[ch].forEach((row, j) =>
    [...row].forEach((c, k) => {
      if (c === "#") cells.push({ i: offset + k, j });
    }),
  );
  offset += 6; // 5 columns + 1 gap
}
cells.sort((p, q) => p.i + p.j - (q.i + q.j)); // far blocks first

const maxI = Math.max(...cells.map((c) => c.i));
const maxJ = Math.max(...cells.map((c) => c.j));
const viewBox = [
  -(maxJ + 1) * A - 4,
  -4,
  (maxI + maxJ + 2) * A + 8,
  (maxI + maxJ + 2) * B + HEIGHT + 8,
].join(" ");

function playClick() {
  const audio = new Audio("/sounds/click.mp3");
  audio.volume = 0.4;
  audio.play().catch(() => {});
}

function Faces({ i, j }: { i: number; j: number }) {
  const x = (i - j) * A;
  const y = (i + j) * B;
  const top = `${x},${y} ${x + A},${y + B} ${x},${y + 2 * B} ${x - A},${y + B}`;
  const left = `${x - A},${y + B} ${x},${y + 2 * B} ${x},${y + 2 * B + HEIGHT} ${x - A},${y + B + HEIGHT}`;
  const right = `${x},${y + 2 * B} ${x + A},${y + B} ${x + A},${y + B + HEIGHT} ${x},${y + 2 * B + HEIGHT}`;
  return (
    <g>
      <polygon points={top} />
      <polygon points={left} />
      <polygon points={right} />
    </g>
  );
}

export function SapSpotlight() {
  const ref = useRef<SVGSVGElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(-999, { stiffness: 200, damping: 25 });
  const y = useSpring(-999, { stiffness: 200, damping: 25 });

  function onPointerMove(e: PointerEvent<SVGSVGElement>) {
    if (reduceMotion || e.pointerType === "touch" || !ref.current) return;
    const ctm = ref.current.getScreenCTM();
    if (!ctm) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    x.set(p.x);
    y.set(p.y);
  }

  function onPointerLeave() {
    x.set(-999);
    y.set(-999);
  }

  return (
    <motion.svg
      ref={ref}
      viewBox={viewBox}
      role="img"
      aria-label="SAP"
      className="mx-auto w-full max-w-xl cursor-pointer text-blue-500"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      onClick={playClick}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      <defs>
        <motion.radialGradient
          id="sap-spot"
          gradientUnits="userSpaceOnUse"
          cx={x}
          cy={y}
          r={90}
        >
          <stop offset="0" stopColor="currentColor" stopOpacity="1" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </motion.radialGradient>
        <pattern
          id="sap-hatch"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="4" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>

      {/* dim base layer */}
      <g fill="url(#sap-hatch)" stroke="currentColor" strokeOpacity={0.25} strokeWidth={0.8}>
        {cells.map((c) => (
          <Faces key={`b-${c.i}-${c.j}`} {...c} />
        ))}
      </g>

      {/* bright outline, only visible near the cursor */}
      <g fill="none" stroke="url(#sap-spot)" strokeWidth={1.6} pointerEvents="none">
        {cells.map((c) => (
          <Faces key={`s-${c.i}-${c.j}`} {...c} />
        ))}
      </g>
    </motion.svg>
  );
}