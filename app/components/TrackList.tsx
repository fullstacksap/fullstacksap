import Link from "next/link";
import { TRACKS } from "@/lib/tracks";
import { isTrackOpen, getPublishedLessons, getLessons } from "@/lib/guides";
import Upcoming from "./Upcoming";

const mono = "font-mono uppercase tracking-[0.14em]";

function Row({ area, title, description, meta }: { area: string; title: string; description: string; meta?: string }) {
  return (
    <div className="grid items-center gap-x-8 gap-y-2 py-5 pr-32 md:grid-cols-[14rem_minmax(0,1fr)]">
      <div>
        <p className={`mb-1 text-[10px] text-brand ${mono}`}>{area}</p>
        <p className={`text-[15px] font-semibold ${mono}`}>{title}</p>
      </div>
      <div>
        <p className="max-w-2xl text-muted-foreground">{description}</p>
        {meta && <p className={`mt-1 text-[10.5px] text-dim ${mono}`}>{meta}</p>}
      </div>
    </div>
  );
}

/** Every track in order. Open tracks link in; the rest are blurred as upcoming. */
export default function TrackList() {
  return (
    <ul className="border-t border-border">
      {TRACKS.map((t) => {
        const open = isTrackOpen(t.slug);
        const meta = open
          ? `${getPublishedLessons(t.slug).length} of ${getLessons(t.slug).length} lessons ready`
          : undefined;
        return (
          <li key={t.slug} className="border-b border-border">
            {open ? (
              <Link
                href={`/guides/${t.slug}`}
                className="group relative block transition-colors hover:bg-card/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <Row {...t} meta={meta} />
                <span
                  className={`absolute top-1/2 right-4 -translate-y-1/2 border border-primary bg-primary px-3 py-1.5 text-[10.5px] text-primary-foreground ${mono}`}
                >
                  Start →
                </span>
              </Link>
            ) : (
              <Upcoming>
                <Row {...t} />
              </Upcoming>
            )}
          </li>
        );
      })}
    </ul>
  );
}
