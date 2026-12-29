import { isTrackOpen } from "@/lib/guides";
import { TRACKS } from "@/lib/tracks";
import PathTile from "./PathTile";

/** Every open path in learning order. The first one is wide: that's where to start. */
export default function TrackGrid() {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {TRACKS.filter((t) => isTrackOpen(t.slug)).map((t, i) => (
        <li key={t.slug} className={i ? undefined : "sm:col-span-2"}>
          <PathTile track={t} wide={!i} />
        </li>
      ))}
    </ol>
  );
}
