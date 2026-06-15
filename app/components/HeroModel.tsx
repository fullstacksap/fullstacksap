"use client";

import { useEffect, useRef } from "react";

const ICON_SIZE = 52;
const LINE_DURATION = 700;
const LOOP_DELAY = 4500;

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

const EDGES = [
  { from: "ecc",  to: "s4",    delay: 0    },
  { from: "pipo", to: "cpi",   delay: 700  },
  { from: "abap", to: "s4",    delay: 1400 },
  { from: "cpi",  to: "btp",   delay: 2100 },
  { from: "cap",  to: "btp",   delay: 2800 },
  { from: "s4",   to: "btp",   delay: 3500 },
  { from: "btp",  to: "fiori", delay: 4200 },
  { from: "s4",   to: "fiori", delay: 4700 },
];

function getCoords(fromId: string, toId: string) {
  const a = NODES.find(n => n.id === fromId)!;
  const b = NODES.find(n => n.id === toId)!;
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

export default function HeroModel() {
  const svgRef = useRef<SVGSVGElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const svgEl = svg!;

    function clearTimers() {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    }

    function reset() {
      svgEl.querySelectorAll<SVGElement>(".hm-node-g").forEach(el => {
        el.style.transition = "none";
        el.style.opacity = "0";
        el.style.transform = "scale(0.4)";
      });
      svgEl.querySelectorAll<SVGLineElement>(".hm-line").forEach(line => {
        const len = Math.sqrt(
          Math.pow(+line.getAttribute("x2")! - +line.getAttribute("x1")!, 2) +
          Math.pow(+line.getAttribute("y2")! - +line.getAttribute("y1")!, 2)
        );
        line.style.transition = "none";
        line.style.strokeDasharray = `${len}`;
        line.style.strokeDashoffset = `${len}`;
      });
    }

    function showNode(id: string) {
      const el = svgEl.querySelector<SVGElement>(`[data-id="${id}"]`);
      if (!el) return;
      el.style.transition = "opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)";
      el.style.opacity = "1";
      el.style.transform = "scale(1)";
    }

    function animate() {
      clearTimers();
      reset();

      const t0 = setTimeout(() => {
        ["ecc", "pipo", "abap", "cap"].forEach(showNode);

        EDGES.forEach(({ from, to, delay }) => {
          const lineEl = svgEl.querySelector<SVGLineElement>(`[data-line="${from}-${to}"]`);

          const t1 = setTimeout(() => {
            if (!lineEl) return;
            lineEl.style.transition = `stroke-dashoffset ${LINE_DURATION}ms cubic-bezier(0.4,0,0.2,1)`;
            lineEl.style.strokeDashoffset = "0";
          }, delay);

          const t2 = setTimeout(() => showNode(to), delay + LINE_DURATION);

          timers.current.push(t1, t2);
        });

        const total = Math.max(...EDGES.map(e => e.delay)) + LINE_DURATION + LOOP_DELAY;
        timers.current.push(setTimeout(animate, total));
      }, 80);

      timers.current.push(t0);
    }

    animate();
    return clearTimers;
  }, []);

  return (
    <div className="hero-model-wrap">
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 1400 620"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <marker id="arr-dark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#0070f2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
          <marker id="arr-light" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M2 1L8 5L2 9" fill="none" stroke="#0064d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </marker>
        </defs>

        {/* Lines */}
        {EDGES.map(({ from, to }) => {
          const c = getCoords(from, to);
          return (
            <line
              key={`${from}-${to}`}
              data-line={`${from}-${to}`}
              className="hm-line"
              x1={c.x1} y1={c.y1}
              x2={c.x2} y2={c.y2}
              strokeWidth="1"
              fill="none"
            />
          );
        })}

        {/* Nodes */}
        {NODES.map((n) => (
          <g
            key={n.id}
            data-id={n.id}
            className="hm-node-g"
            style={{
              opacity: 0,
              transform: "scale(0.4)",
              transformOrigin: `${n.x}px ${n.y}px`,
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
      <div className="hero-model-overlay" />
    </div>
  );
}