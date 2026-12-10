import Link from "next/link";
import { TRACKS } from "@/lib/tracks";
import { getLessons, getPublishedLessons, isTrackOpen } from "@/lib/guides";
import Upcoming from "./Upcoming";

function Card({
  n,
  elective,
  title,
  description,
  footer,
  highlight,
}: {
  n: number;
  elective?: boolean;
  title: string;
  description: string;
  footer: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex h-full min-h-48 flex-col rounded-xl border bg-card p-5 transition-colors ${
        highlight ? "border-brand/60 shadow-[4px_4px_0_0_var(--primary)]" : "border-border"
      }`}
    >
      <p className="label mb-3 text-dim">{elective ? "Elective" : `Track ${String(n).padStart(2, "0")}`}</p>
      <p className="mb-2 font-mono text-[15px] font-bold uppercase">{title}</p>
      <p className="text-[14.5px] leading-relaxed text-muted-foreground">{description}</p>
      <div className="label mt-auto flex items-center justify-between pt-6 text-dim">{footer}</div>
    </div>
  );
}

/** Every track as a card, in learning order. Open tracks link in; the rest blur as upcoming. */
export default function TrackGrid() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {TRACKS.map((t, i) => {
        const total = getLessons(t.slug).length;
        const live = getPublishedLessons(t.slug).length;
        const card = (
          <Card
            n={i}
            elective={t.elective}
            title={t.title}
            description={t.description}
            highlight={isTrackOpen(t.slug)}
            footer={
              isTrackOpen(t.slug) ? (
                <>
                  <span>
                    {live}/{total} lessons live
                  </span>
                  <span className="text-brand">Start here →</span>
                </>
              ) : (
                <span>{total ? `${total} lessons planned` : "Being planned"}</span>
              )
            }
          />
        );
        return (
          <li key={t.slug}>
            {isTrackOpen(t.slug) ? (
              <Link
                href={`/guides/${t.slug}`}
                className="block h-full rounded-xl hover:brightness-125 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {card}
              </Link>
            ) : (
              <Upcoming>{card}</Upcoming>
            )}
          </li>
        );
      })}
    </ul>
  );
}
