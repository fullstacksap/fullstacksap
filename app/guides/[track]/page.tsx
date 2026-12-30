import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TRACKS, getTrack } from "@/lib/tracks";
import { getLessons, isTrackOpen } from "@/lib/guides";
import TrackIcon from "../../components/TrackIcon";
import { trackTone } from "@/lib/tones";
import Glide from "../../components/Glide";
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

export default async function TrackPage({ params }: { params: Promise<{ track: string }> }) {
  const { track } = await params;
  const t = getTrack(track);
  if (!t || !isTrackOpen(track)) notFound();
  const lessons = getLessons(track);
  const live = lessons.filter((l) => l.live);
  const hours = Math.round((live.reduce((n, l) => n + l.readingTime, 0) / 60) * 2) / 2;

  return (
    <main data-tone={trackTone(track)}>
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
        icon={<TrackIcon slug={track} />}
        eyebrow={
          <>
            <Link href="/guides">Guides</Link>, {live.length} lessons, about {hours} {hours === 1 ? "hour" : "hours"} of reading
          </>
        }
        title={t.title}
        intro={t.description}
        action={<TrackProgress track={track} lessons={live.map((l) => ({ slug: l.slug, title: l.frontmatter.title, order: l.order }))} />}
      >
        <Glide className="panel p-1.5">
          <ol>
            {lessons.map((l) => {
              const cells = (
                <>
                  <LessonNumber track={track} lesson={l.slug} n={l.order} />
                  <h2 className={l.live ? "text-[15px]" : "text-[15px] text-dim"}>{l.frontmatter.title}</h2>
                  <span className="text-[14.5px] leading-normal text-pretty text-muted-foreground max-md:col-start-2">{l.frontmatter.summary}</span>
                  <span className="text-right text-[13px] whitespace-nowrap text-dim tabular-nums max-md:hidden">{l.live ? `${l.readingTime} min` : "on the way"}</span>
                </>
              );
              const row = "row grid-cols-[1.5rem_minmax(0,1fr)] gap-x-4 gap-y-1 px-3 py-4 md:grid-cols-[1.5rem_17rem_minmax(0,1fr)_4.5rem] md:gap-x-6 md:px-4";
              return (
                <li key={l.slug} className="border-b border-border last:border-0">
                  {l.live ? (
                    <Link data-row href={`/guides/${track}/${l.slug}`} className={row}>
                      {cells}
                    </Link>
                  ) : (
                    <div className={row}>{cells}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </Glide>
      </Section>
    </main>
  );
}
