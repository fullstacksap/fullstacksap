import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { TRACKS, getTrack } from "@/lib/tracks";
import { getLessons, getPublishedLessons } from "@/lib/guides";
import { mdxComponents } from "@/lib/mdx-components";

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
  return {
    title: l?.frontmatter.title ?? "Lesson",
    description: l?.frontmatter.summary,
    alternates: { canonical: `/guides/${track}/${lesson}` },
  };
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

  // The next lesson in order, whether written yet or not.
  const all = getLessons(track);
  const next = all[all.findIndex((x) => x.slug === l.slug) + 1];

  return (
    <article className="blog-post">
      <header className="blog-post-header">
        <p className={`mb-4 text-[11px] text-brand ${mono}`}>
          <Link href={`/guides/${track}`} className="hover:underline">
            {t.title}
          </Link>{" "}
          · Lesson {String(l.order).padStart(2, "0")}
        </p>
        <h1>{l.frontmatter.title}</h1>
        <p className="blog-post-meta">{l.readingTime} min read</p>
      </header>

      <div className="blog-post-content">
        <MDXRemote
          source={l.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
        />
      </div>

      <nav aria-label="Lesson navigation" className="mt-12 border-t border-border pt-6">
        {next && !next.frontmatter.upcoming ? (
          <Link href={`/guides/${track}/${next.slug}`} className="group block">
            <span className={`text-[10.5px] text-dim ${mono}`}>Next lesson</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-brand">
              {next.frontmatter.title} →
            </span>
          </Link>
        ) : next ? (
          <div>
            <span className={`text-[10.5px] text-dim ${mono}`}>Next lesson · Upcoming</span>
            <span className="mt-1 block text-lg font-semibold text-muted-foreground">
              {next.frontmatter.title}
            </span>
          </div>
        ) : null}
        <Link href={`/guides/${track}`} className={`mt-6 inline-block text-[11px] text-brand hover:underline ${mono}`}>
          ← All {t.title} lessons
        </Link>
      </nav>
    </article>
  );
}
