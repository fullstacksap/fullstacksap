import type { Metadata } from "next";
import Link from "next/link";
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
import { look } from "@/lib/look";
import PaperObject from "../../../components/PaperObject";
import { PageHead } from "../../../components/Section";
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
    <article className="mx-auto w-full max-w-300 px-4 pt-20 pb-10 md:px-8 xl:px-0">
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
        wears={track}
        eyebrow={
          <>
            <Link href={`/guides/${track}`}>{t.title}</Link>, lesson {l.order}
          </>
        }
        title={fm.title}
        intro={
          <>
            {fm.summary}
            <span className="mt-3 block text-[15px] font-semibold">{facts}</span>
          </>
        }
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
          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-[26px] border border-border bg-card p-5 md:p-6">
            <MarkDone track={track} lesson={lesson} />
          </div>
          {next && (
            <Link href={`/guides/${track}/${next.slug}`} className={`tile tone-${look(track).tone} mt-4 flex-row items-center focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none`}>
              <span className="min-w-0 flex-1 p-6">
                <span className="block text-[15px] font-semibold">Lesson {next.order}</span>
                <span className="mt-1 block font-heading text-[clamp(22px,3vw,32px)] leading-[1.05] font-extrabold tracking-[-0.02em]">{next.frontmatter.title}</span>
              </span>
              <PaperObject name={track} sizes="200px" className="w-32 shrink-0 self-end md:w-44" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
