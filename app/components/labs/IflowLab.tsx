"use client";

import BreakLab from "./BreakLab";
import IflowLine, { type Line } from "./IflowLine";
import { SCENARIO, STATIONS, noticed } from "./iflowStations";

export default function IflowLab({ line }: { line: Line }) {
  return (
    <BreakLab
      pieces={STATIONS}
      scenario={SCENARIO}
      heading="The line, station by station"
      hint="Untick a station, or click it in the drawing, to break it. The place where you see the problem isn't always the broken one."
      success="All three orders are booked, and the monitoring says so."
      notice={noticed}
      fade={false}
    >
      {(machine) => <IflowLine line={line} {...machine} />}
    </BreakLab>
  );
}
