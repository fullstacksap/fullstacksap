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
import JsonLd from "../../../components/JsonLd";
import MarkDone from "../../../components/progress/MarkDone";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

const DEPLOYMENT_LABEL: Record<Deployment, string> = {
  "public-cloud": "Public Cloud",
  "private-cloud": "Private Cloud",
  "on-premise": "On-premise",
  btp: "BTP",
};

const mono = "font-mono uppercase tracking-[0.14em]";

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

  return (
    <article className="blog-post">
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
      <header className="blog-post-header">
        <p className={`mb-4 text-[11px] text-brand ${mono}`}>
          <Link href={`/guides/${track}`} className="hover:underline">
            {t.title}
          </Link>{" "}
          · Lesson {String(l.order).padStart(2, "0")}
        </p>
        <h1>{l.frontmatter.title}</h1>
        <p className="blog-post-meta">
          {l.readingTime} min
          {l.frontmatter.level !== undefined && ` · Level ${l.frontmatter.level}`}
          {l.frontmatter.lastVerified && ` · Verified ${l.frontmatter.lastVerified}`}
        </p>
        {l.frontmatter.appliesTo && l.frontmatter.appliesTo.length > 0 && (
          <ul aria-label="Applies to" className="mt-3 flex flex-wrap gap-1.5">
            {l.frontmatter.appliesTo.map((d) => (
              <li key={d} className="label rounded-full border border-border px-2.5 py-1 text-[10px] text-muted-foreground">
                {DEPLOYMENT_LABEL[d]}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="blog-post-content">
        <MDXRemote
          source={l.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
        />
      </div>

      <div className="mt-12 border-t border-border pt-6">
        <MarkDone track={track} lesson={lesson} />
      </div>

      <nav aria-label="Lesson navigation" className="mt-8">
        {/* "Next lesson" is the last section of every lesson (sap-lesson-author), so it isn't repeated here. */}
        <Link href={`/guides/${track}`} className={`inline-block text-[11px] text-brand hover:underline ${mono}`}>
          ← All {t.title} lessons
        </Link>
      </nav>
    </article>
  );
}
