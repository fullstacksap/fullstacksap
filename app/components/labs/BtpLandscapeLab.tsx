"use client";

import BreakLab from "./BreakLab";
import BtpTrack, { type Track } from "./BtpTrack";
import { PIECES, SCENARIO } from "./btpLab";

export default function BtpLandscapeLab({ track }: { track: Track }) {
  return (
    <BreakLab
      pieces={PIECES}
      scenario={SCENARIO}
      heading="The request, piece by piece"
      hint="Untick a piece, or click its gate, to break it. The request stops at the first broken one."
      success="Every piece is up. The user sees the sales orders."
    >
      {(machine) => <BtpTrack track={track} {...machine} />}
    </BreakLab>
  );
}
