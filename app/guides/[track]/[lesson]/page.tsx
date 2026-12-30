import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { TRACKS, getTrack } from "@/lib/tracks";
import { getPublishedLessons } from "@/lib/guides";
import { mdxComponents } from "@/lib/mdx-components";
import type { Deployment } from "@/lib/guides";
import { formatDate } from "@/lib/blog";
import { headings } from "@/lib/headings";
import { PageHead } from "../../../components/Section";
import TrackIcon from "../../../components/TrackIcon";
import { trackTone } from "@/lib/tones";
import Toc from "../../../components/Toc";
import JsonLd from "../../../components/JsonLd";
import MarkDone from "../../../components/progress/MarkDone";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

const DEPLOYMENT_LABEL: Record<Deployment, string> = {
  "public-cloud": "Public Cloud",
  "private-cloud": "Private Cloud",
  "on-premise": "On-premise",
  btp: "BTP",
};

export const dynamicParams = false;

export function generateStaticParams() {
  return TRACKS.flatMap((t) =>
    getPublishedLessons(t.slug).map((l) => ({ track: t.slug, lesson: l.slug }))
  );
}

function find(track: string, lesson: string) {
  return getPublishedLessons(track).find((l) => l.slug === lesson);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string; lesson: string }>;
}): Promise<Metadata> {
  const { track, lesson } = await params;
  const l = find(track, lesson);
  return pageMetadata({
    title: l?.frontmatter.title ?? "Lesson",
    description: l?.frontmatter.summary ?? "",
    path: `/guides/${track}/${lesson}`,
    type: "article",
    modifiedTime: l?.frontmatter.lastVerified,
    section: getTrack(track)?.title,
    ownImage: true,
  });
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ track: string; lesson: string }>;
}) {
  const { track, lesson } = await params;
  const t = getTrack(track);
  const l = find(track, lesson);
  if (!t || !l) notFound();
  const fm = l.frontmatter;
  const url = `/guides/${track}/${lesson}`;
  const next = getPublishedLessons(track).find((x) => x.order > l.order);
  const facts = [
    `${l.readingTime} min`,
    fm.appliesTo?.length ? fm.appliesTo.map((d) => DEPLOYMENT_LABEL[d]).join(", ") : null,
    fm.lastVerified ? `checked on ${formatDate(fm.lastVerified)}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <article data-tone={trackTone(track)} className="shell">
      <JsonLd
        data={[
          {
            "@type": "LearningResource",
            name: fm.title,
            description: fm.summary,
            url: absoluteUrl(url),
            inLanguage: "en",
            learningResourceType: "Lesson",
            isAccessibleForFree: true,
            // Levels 0-5 from the sap-lesson-author skill.
            educationalLevel: (fm.level ?? 0) <= 1 ? "Beginner" : (fm.level ?? 0) <= 3 ? "Intermediate" : "Advanced",
            ...(fm.duration ? { timeRequired: `PT${fm.duration}M` } : {}),
            ...(fm.lastVerified ? { dateModified: fm.lastVerified } : {}),
            isPartOf: { "@type": "Course", name: t.title, url: absoluteUrl(`/guides/${track}`) },
            publisher: ORGANIZATION,
          },
          breadcrumbs([
            { name: "Guides", path: "/guides" },
            { name: t.title, path: `/guides/${track}` },
            { name: fm.title, path: url },
          ]),
        ]}
      />
      <PageHead
        id="lesson"
        icon={<TrackIcon slug={track} />}
        eyebrow={
          <>
            <Link href={`/guides/${track}`}>{t.title}</Link>, lesson {l.order} · {facts}
          </>
        }
        title={fm.title}
        intro={fm.summary}
      />
      <div className="lesson-columns">
        <Toc items={headings(l.content)} />
        <div className="min-w-0">
          <div className="blog-post-content">
            <MDXRemote
              source={l.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
            />
          </div>
          <div className="mt-14">
            <MarkDone track={track} lesson={lesson} />
          </div>
          {next && (
            <Link href={`/guides/${track}/${next.slug}`} className="panel tint group mt-6 flex items-baseline justify-between gap-6 p-5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              <span>
                <span className="label block text-dim">Lesson {next.order}</span>
                <span className="mt-1 block text-[19px] tracking-[-0.015em]">{next.frontmatter.title}</span>
              </span>
              <ArrowRight aria-hidden className="size-4 shrink-0 self-center text-dim transition-[translate,color] duration-(--dur-fast) group-hover:translate-x-1 group-hover:text-tone" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
