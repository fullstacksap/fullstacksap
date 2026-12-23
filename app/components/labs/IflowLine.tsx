"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Machine } from "./BreakLab";
import "./anatomy.css";

type Flat = [number, number];

export type Line = {
  width: number;
  height: number;
  /** Finished SVG, drawn at build time by iflowLine.mjs. */
  body: string;
  /** Screen offset of one unit along the belt, across it, and up. */
  ux: Flat;
  uy: Flat;
  uz: Flat;
  lift: number;
  top: number;
  length: number;
  start: number;
  gates: number[];
  split: number;
  bay: [number, number, number];
  end: number;
};

type Order = { x: number; y: number; z: number; gone: boolean };
type Signal = "" | "completed" | "retry" | "parked";

const SLOW = 66; // belt units per second before the splitter
const FAST = 145; // and after it: the faster belt pulls the orders apart
const TRIES = 3;
const [SENDER, MAPPING, SPLITTER, NUMBER, JSON_STEP, LOGIN, SERVICE] = [0, 1, 2, 3, 4, 5, 6];
/** The order whose remark has a quotation mark. */
const TRICKY = 1;

export default function IflowLine({ line, closed, hidden, onGate }: Machine & { line: Line }) {
  const root = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const [sent, setSent] = useState(0);
  const [seen, setSeen] = useState(false);
  const key = closed.map(Number).join("");
  const art = useMemo(() => ({ __html: line.body }), [line.body]);

  // Start the first run when the machine is on screen.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Broken stations: drop the barrier, mark the tool.
  useEffect(() => {
    const node = root.current;
    node?.querySelectorAll<SVGGElement>("[data-blade]").forEach((g) => {
      const down = key[Number(g.dataset.blade)] === "1";
      const rise = down ? 0 : line.lift;
      g.style.transform = `translate(${line.uz[0] * rise}px, ${line.uz[1] * rise}px)`;
      g.toggleAttribute("data-down", down);
    });
    node?.querySelectorAll<SVGGElement>("[data-tool]").forEach((g) => {
      g.toggleAttribute("data-off", key[Number(g.dataset.tool)] === "1");
    });
  }, [key, line]);

  // One night: move the orders until each one is booked, parked or waiting.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const broken = [...key].map((c) => c === "1");
    const { gates, length, end, bay } = line;
    const pitch = length + 2;
    const whole = broken[SPLITTER];
    const spacing = whole ? length : pitch;
    const barrier = [SENDER, LOGIN, SERVICE].find((i) => broken[i]);
    const groups = [0, 1, 2].map((j) => node.querySelectorAll<SVGGElement>(`[data-parcel="${j}"]`));
    const lamps = node.querySelectorAll<SVGPathElement>("[data-lamp]");
    const svg = node.querySelector("svg[role=img]");
    const say = (t: string) => {
      if (readout.current) readout.current.textContent = t;
    };
    const signal = (s: Signal) => svg?.setAttribute("data-signal", s);

    const orders: Order[] = [0, 1, 2].map((j) => ({ x: line.start - j * length, y: 0, z: line.top, gone: false }));

    const draw = () => {
      const lead = Math.max(...orders.map((o) => o.x));
      orders.forEach((o, j) => {
        const passed = (i: number) => o.x > gates[i];
        const empty = broken[MAPPING] && passed(MAPPING);
        const look: Record<string, boolean> = {
          raw: !passed(MAPPING),
          ours: passed(MAPPING) && !empty,
          hollow: empty,
          label: passed(NUMBER) && !broken[NUMBER] && !empty && !whole,
          tape: passed(JSON_STEP) && !(broken[JSON_STEP] && j === TRICKY),
        };
        const x = o.x * line.ux[0] + o.y * line.uy[0] + o.z * line.uz[0];
        const y = o.x * line.ux[1] + o.y * line.uy[1] + o.z * line.uz[1];
        groups[j].forEach((g) => {
          const mine = (g.dataset.layer === "parked") === o.y < 0;
          g.style.display = mine && !o.gone ? "" : "none";
          g.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
          g.querySelectorAll<SVGGElement>("[data-look]").forEach((l) => {
            l.style.display = look[l.dataset.look ?? ""] ? "" : "none";
          });
        });
      });
      lamps.forEach((l, i) => {
        const reached = lead >= gates[i] - 1.5 && !(broken[MAPPING] && i > SPLITTER);
        l.dataset.state = !reached ? "" : broken[i] ? "stopped" : "passed";
      });
    };

    /** The end of the night, for reduced motion and for the last frame. */
    const finish = () => {
      orders.forEach((o, j) => {
        o.y = 0;
        o.z = line.top;
        o.x = end - j * pitch;
      });
      if (barrier === SENDER) {
        orders.forEach((o, j) => (o.x = gates[SENDER] - 1 - j * length));
        signal("");
        say("no message started");
      } else if (broken[MAPPING]) {
        orders.forEach((o) => {
          o.x = gates[SPLITTER] + 1;
          o.gone = true;
        });
        signal("completed");
        say("Completed · 0 bookings");
      } else if (barrier !== undefined) {
        orders.forEach((o, j) => (o.x = gates[barrier] - 1 - j * spacing));
        signal("retry");
        say(barrier === LOGIN ? "Retry · 401" : "Retry · service is down");
      } else if (whole) {
        orders.forEach((o, j) => (o.x = bay[0] - j * length));
        signal("parked");
        say("refused with 400 · 0 bookings");
      } else if (broken[JSON_STEP]) {
        orders[2].x = end - pitch;
        Object.assign(orders[TRICKY], { x: bay[0], y: bay[1], z: bay[2] });
        signal("parked");
        say("2 bookings · 1 parked with 400");
      } else {
        signal("completed");
        say(broken[NUMBER] ? "3 bookings · no order number" : "Completed · 3 bookings");
      }
      draw();
    };

    signal("");
    draw();
    if (hidden) {
      say("pick the broken station");
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    if (!seen) {
      say("ready");
      return;
    }

    say("the mall's file is on its way");
    let last = 0;
    let bounce = 0; // seconds at the barrier, or on the way back from the service
    let parked = 0; // seconds since the tricky order was refused
    let rest = 0;
    let frame = requestAnimationFrame(function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      let moving = false;

      const refuseOne = !whole && broken[JSON_STEP] && barrier === undefined;
      const stopAt = barrier !== undefined ? gates[barrier] - 1 : whole ? gates[SERVICE] - 1 : end;
      const leadThrough = orders[0].x > gates[SPLITTER];

      orders.forEach((o, j) => {
        if (o.gone) return;
        if (refuseOne && j === TRICKY && (parked > 0 || o.x >= gates[SERVICE] - 1)) {
          parked += dt;
          moving = true;
          // back from the service's door, then sideways into the bay
          const back = Math.min(1, parked / 0.4);
          const side = Math.min(1, Math.max(0, (parked - 0.45) / 0.4));
          o.x = gates[SERVICE] - 1 + (bay[0] - gates[SERVICE] + 1) * back;
          o.y = bay[1] * side;
          o.z = line.top + (bay[2] - line.top) * Math.max(0, side * 2 - 1);
          if (side === 1) moving = false;
          return;
        }
        const fast = whole ? leadThrough : o.x > gates[SPLITTER];
        let limit = j === 0 ? stopAt : orders[j - 1].x - (o.x > gates[SPLITTER] ? spacing : length);
        if (refuseOne) {
          if (j === TRICKY) limit = gates[SERVICE] - 1;
          // the third order waits until the bay is clear, then closes up behind the first
          if (j === 2) limit = parked > 0.85 ? end - pitch : Math.min(limit, bay[0] - pitch - 2);
        }
        const next = Math.max(o.x, Math.min(limit, o.x + (fast ? FAST : SLOW) * dt));
        if (next > o.x + 0.001) moving = true;
        o.x = next;
        if (broken[MAPPING] && o.x >= gates[SPLITTER]) o.gone = true;
      });
      draw();

      if (!moving) {
        if (barrier !== undefined && barrier !== SENDER) {
          // three tries against a closed door
          signal("retry");
          bounce += dt;
          const step = Math.min(TRIES, Math.floor(bounce / 0.55) + 1);
          say(`try ${step} of many: ${barrier === LOGIN ? "401" : "no answer"}`);
          const push = Math.sin(Math.min(1, (bounce % 0.55) / 0.4) * Math.PI) * 9;
          if (bounce < TRIES * 0.55) {
            orders.forEach((o, j) => (o.x = gates[barrier] - 1 - j * spacing - push));
            draw();
            orders.forEach((o, j) => (o.x = gates[barrier] - 1 - j * spacing));
            frame = requestAnimationFrame(tick);
            return;
          }
        } else if (whole && barrier === undefined && !broken[MAPPING] && bounce < 0.5) {
          say("the service refuses the file: 400");
          bounce += dt;
          const back = Math.min(1, bounce / 0.5);
          orders.forEach((o, j) => (o.x = gates[SERVICE] - 1 - j * length + (bay[0] - gates[SERVICE] + 1) * back));
          draw();
          if (bounce < 0.5) orders.forEach((o, j) => (o.x = gates[SERVICE] - 1 - j * length));
          frame = requestAnimationFrame(tick);
          return;
        }
        rest += dt;
        if (rest > 0.25) {
          finish();
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [key, hidden, seen, sent, line]);

  return (
    <figure className="anatomy">
      <div ref={root} className="relative overflow-hidden rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5 font-mono text-[12px]">
          <span ref={readout} className="min-w-0 truncate text-muted-foreground">
            ready
          </span>
          <button
            type="button"
            disabled={hidden}
            onClick={() => setSent((n) => n + 1)}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-border px-3 hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:opacity-45"
          >
            <Play aria-hidden className="size-3.5" /> Send the file
          </button>
        </div>
        <svg
          viewBox={`0 0 ${line.width} ${line.height}`}
          role="img"
          aria-label="A parcel line with seven stations. One long crate from the mall becomes three parcels at the splitter and ends as three bookings at HomeCrew. A signal tower shows the status that monitoring would report."
          className="block h-auto w-full py-3"
          onClick={(e) => {
            const gate = (e.target as Element).closest<SVGElement>("[data-gate]");
            if (gate) onGate(Number(gate.dataset.gate));
          }}
          dangerouslySetInnerHTML={art}
        />
      </div>
      <figcaption className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-muted-foreground">
        The long crate is the mall&apos;s file, and the splitter turns it into three orders. The tower is your
        monitoring: green for Completed, yellow for Retry, red when an order was parked for a person. Watch the tower and
        the shelf at the end. They don&apos;t always agree.
      </figcaption>
    </figure>
  );
}
