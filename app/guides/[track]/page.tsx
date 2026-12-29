import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TRACKS, getTrack } from "@/lib/tracks";
import { getLessons, isTrackOpen } from "@/lib/guides";
import Section from "../../components/Section";
import Upcoming from "../../components/Upcoming";
import LessonNumber from "../../components/progress/LessonNumber";
import TrackProgress from "../../components/progress/TrackProgress";
import JsonLd from "../../components/JsonLd";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

const mono = "font-mono uppercase tracking-[0.14em]";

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

function LessonRow({ n, title, summary, num }: { n: number; title: string; summary: string; num?: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[3rem_minmax(0,1fr)] gap-4 py-5 pr-4 md:pr-32">
      <span className={`pt-1 text-[12px] text-brand ${mono}`}>{num ?? String(n).padStart(2, "0")}</span>
      <div>
        <p className="mb-1 text-lg font-semibold">{title}</p>
        <p className="text-muted-foreground">{summary}</p>
      </div>
    </div>
  );
}

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t || !isTrackOpen(track)) notFound();
  const lessons = getLessons(track);
  const live = lessons.filter((l) => l.live);

  return (
    <main className="pt-24">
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
      <Section h1
        id="track"
        eyebrow={t.area}
        title={t.title}
        intro={t.description}
        action={
          <Link href="/guides" className={`text-[11px] text-brand hover:underline ${mono}`}>
            ← All tracks
          </Link>
        }
      >
        <TrackProgress
          track={track}
          lessons={live.map((l) => ({ slug: l.slug, title: l.frontmatter.title, order: l.order }))}
        />
        <ol className="border-t border-border">
          {lessons.map((l) => (
            <li key={l.slug} className="border-b border-border">
              {!l.live ? (
                <Upcoming>
                  <LessonRow n={l.order} {...l.frontmatter} />
                </Upcoming>
              ) : (
                <Link
                  href={`/guides/${track}/${l.slug}`}
                  className="relative block transition-colors hover:bg-card/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <LessonRow
                    n={l.order}
                    {...l.frontmatter}
                    num={<LessonNumber track={track} lesson={l.slug} n={l.order} />}
                  />
                  <span className={`absolute top-1/2 right-4 hidden -translate-y-1/2 text-[10.5px] text-dim md:block ${mono}`}>
                    {l.readingTime} min →
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Section>
    </main>
  );
}
