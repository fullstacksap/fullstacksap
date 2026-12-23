"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Play } from "lucide-react";
import "./anatomy.css";

type Flat = [number, number];

export type Track = {
  width: number;
  height: number;
  /** Finished SVG, drawn at build time by btpTrack.mjs. */
  body: string;
  /** Screen offset of one unit along the track, and one unit up. */
  ux: Flat;
  uz: Flat;
  lift: number;
  slip: number;
  radius: number;
  start: number;
  end: number;
  gates: number[];
  levels: Flat[];
  tunnel: Flat;
};

type Props = {
  track: Track;
  /** One entry per piece: true when its gate is down. */
  closed: boolean[];
  /** Mystery mode before the guess: nothing moves, nothing is given away. */
  hidden: boolean;
  onGate: (index: number) => void;
};

const SPEED = 135; // track units per second
const label = (i: number) => `gate ${String(i + 1).padStart(2, "0")}`;

/** Height of the ball's resting surface at x, easing down over each edge. */
function floorAt(levels: Flat[], x: number) {
  let z = levels[0][1];
  for (let i = 1; i < levels.length; i++) {
    const t = Math.min(1, Math.max(0, (x - levels[i][0]) / 9));
    z += (levels[i][1] - levels[i - 1][1]) * t * t;
  }
  return z;
}

export default function BtpTrack({ track, closed, hidden, onGate }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const [sent, setSent] = useState(0);
  const [seen, setSeen] = useState(false);
  const stop = closed.indexOf(true);
  const closedKey = closed.map(Number).join("");
  const art = useMemo(() => ({ __html: track.body }), [track.body]);

  // Start the first run when the machine is on screen.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setSeen(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Drop or raise the gates.
  useEffect(() => {
    root.current?.querySelectorAll<SVGGElement>("[data-blade]").forEach((g) => {
      const down = closedKey[Number(g.dataset.blade)] === "1";
      const rise = down ? 0 : track.lift;
      g.style.transform = `translate(${track.uz[0] * rise}px, ${track.uz[1] * rise}px)`;
      g.toggleAttribute("data-down", down);
    });
  }, [closedKey, track]);

  // One request: roll until the first closed gate, or into the tray.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const balls = node.querySelectorAll<SVGGElement>("[data-ball]");
    const mouth = node.querySelector<SVGGElement>("[data-mouth]");
    const slip = node.querySelector<SVGGElement>("[data-slip]");
    const lamps = node.querySelectorAll<SVGPathElement>("[data-lamp]");
    const say = (text: string) => {
      if (readout.current) readout.current.textContent = text;
    };
    const rest = stop < 0 ? track.end : track.gates[stop] - 0.8 - track.radius;

    const place = (x: number) => {
      const z = floorAt(track.levels, x);
      const t = `translate(${(x * track.ux[0] + z * track.uz[0]).toFixed(2)} ${(x * track.ux[1] + z * track.uz[1]).toFixed(2)})`;
      // 0: before the firewall, 1: leaving the tunnel (clipped by its mouth), 2: past it
      const slot = x < (track.tunnel[0] + track.tunnel[1]) / 2 ? 0 : x < track.tunnel[1] + track.radius + 2 ? 1 : 2;
      balls.forEach((b, i) => {
        b.style.display = i === slot ? "" : "none";
        if (i === slot) b.setAttribute("transform", t);
      });
      mouth?.toggleAttribute("data-on", slot === 1);
      lamps.forEach((l, i) => {
        l.dataset.state = i === stop && x >= rest - 0.5 ? "stopped" : x > track.gates[i] ? "passed" : "";
      });
    };
    const print = (share: number) => {
      const up = track.slip * share;
      slip?.setAttribute("transform", `translate(${(up * track.uz[0]).toFixed(2)} ${(up * track.uz[1]).toFixed(2)})`);
    };
    const finish = () => {
      place(rest);
      print(stop < 0 ? 1 : 0);
      say(stop < 0 ? "passed all 7 gates" : `stopped at ${label(stop)}`);
    };

    print(0);
    place(track.start);
    if (hidden) {
      say("pick the broken gate");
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

    say("request sent");
    let x = track.start;
    let last = 0;
    let after = 0;
    let frame = requestAnimationFrame(function tick(now: number) {
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
      last = now;
      if (x < rest) {
        x = Math.min(rest, x + SPEED * dt);
        place(x);
      } else {
        after += dt;
        // two small rebounds off the gate, or the order slip printing
        if (stop >= 0) place(rest - 7 * Math.exp(-after * 7) * Math.abs(Math.sin(after * 13)));
        else print(1 - Math.exp(-after * 7));
        if (after > 0.8) {
          finish();
          return;
        }
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [closedKey, hidden, seen, sent, stop, track]);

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
            <Play aria-hidden className="size-3.5" /> Send request
          </button>
        </div>
        <svg
          viewBox={`0 0 ${track.width} ${track.height}`}
          role="img"
          aria-label="A ball track with seven gates. The first five stand on SAP BTP, then a tunnel passes through a firewall to the last two in the company network. A broken piece drops its gate and the ball stops there."
          className="block h-auto w-full py-3"
          onClick={(e) => {
            const gate = (e.target as Element).closest<SVGElement>("[data-gate]");
            if (gate) onGate(Number(gate.dataset.gate));
          }}
          dangerouslySetInnerHTML={art}
        />
      </div>
      <figcaption className="mt-3 max-w-3xl text-[13.5px] leading-relaxed text-muted-foreground">
        The ball is one request. The brick wall is the company firewall, and the tube through it is the Cloud
        Connector&apos;s tunnel. Gates 01 and 02 are checked when you deploy, 03 to 07 every time a user opens the app.
      </figcaption>
    </figure>
  );
}
