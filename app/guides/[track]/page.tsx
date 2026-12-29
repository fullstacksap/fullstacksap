import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TRACKS, getTrack } from "@/lib/tracks";
import { getLessons, isTrackOpen } from "@/lib/guides";
import { look } from "@/lib/look";
import Section from "../../components/Section";
import LessonNumber from "../../components/progress/LessonNumber";
import TrackProgress from "../../components/progress/TrackProgress";
import JsonLd from "../../components/JsonLd";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return TRACKS.filter((t) => isTrackOpen(t.slug)).map((t) => ({ track: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ track: string }> }): Promise<Metadata> {
  const { track } = await params;
  const t = getTrack(track);
  return pageMetadata({
    title: t ? `${t.title} guide` : "Guide",
    description: t?.description ?? "",
    path: `/guides/${track}`,
    ownImage: true,
  });
}

type Row = { track: string; slug: string; order: number; title: string; summary: string; minutes?: number };

/** One stop on the path. Without a link it's a lesson that isn't written yet. */
function Stop({ track, slug, order, title, summary, minutes }: Row) {
  const live = minutes !== undefined;
  const body = (
    <>
      <LessonNumber track={track} lesson={slug} n={order} live={live} />
      <span className="min-w-0 flex-1">
        <span className="block font-heading text-[20px] leading-[1.15] font-bold tracking-[-0.015em] md:text-[23px]">{title}</span>
        <span className="mt-1.5 block text-[16px] leading-relaxed text-muted-foreground">{summary}</span>
      </span>
      <span className="shrink-0 self-center text-[15px] text-dim max-md:hidden">{live ? `${minutes} min` : "on the way"}</span>
    </>
  );
  const box = "flex gap-4 rounded-[22px] border p-4 md:gap-6 md:p-5";
  return live ? (
    <Link href={`/guides/${track}/${slug}`} className={`${box} border-border bg-card transition-[translate,border-color] duration-200 hover:translate-x-1.5 hover:border-(--tone) focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none`}>
      {body}
    </Link>
  ) : (
    <div className={`${box} border-dashed border-border`}>{body}</div>
  );
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t || !isTrackOpen(track)) notFound();
  const lessons = getLessons(track);
  const live = lessons.filter((l) => l.live);

  return (
    <main className="pt-20">
      <JsonLd
        data={[
          {
            "@type": "Course",
            name: t.title,
            description: t.description,
            url: absoluteUrl(`/guides/${track}`),
            inLanguage: "en",
            isAccessibleForFree: true,
            provider: ORGANIZATION,
            hasPart: live.map((l) => ({
              "@type": "LearningResource",
              name: l.frontmatter.title,
              url: absoluteUrl(`/guides/${track}/${l.slug}`),
            })),
          },
          breadcrumbs([
            { name: "Guides", path: "/guides" },
            { name: t.title, path: `/guides/${track}` },
          ]),
        ]}
      />
      <Section
        h1
        id="track"
        wears={track}
        eyebrow={`${live.length} lessons, about ${Math.round(live.reduce((n, l) => n + l.readingTime, 0) / 60 * 2) / 2} hours of reading`}
        title={t.title}
        intro={t.description}
        action={
          <Link href="/guides">
            All paths
          </Link>
        }
      >
        <TrackProgress
          track={track}
          lessons={live.map((l) => ({ slug: l.slug, title: l.frontmatter.title, order: l.order }))}
        />
        <ol className={`tone-${look(track).tone} trail space-y-3`}>
          {lessons.map((l) => (
            <li key={l.slug}>
              <Stop track={track} slug={l.slug} order={l.order} title={l.frontmatter.title} summary={l.frontmatter.summary} minutes={l.live ? l.readingTime : undefined} />
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
