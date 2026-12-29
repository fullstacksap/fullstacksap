import type { Metadata } from "next";
import Link from "next/link";
import Section from "../components/Section";
import { pageMetadata } from "@/lib/seo";
import { formatDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Blog",
    description: "Where SAP is heading, month by month: events, platform changes, integration and AI, and what they mean for developers.",
    path: "/blog",
  }),
  alternates: { canonical: "/blog", types: { "application/rss+xml": "/blog/rss.xml" } },
};

export default function BlogPage() {
  const posts = getAllPosts();
  const years = [...new Set(posts.map((p) => p.frontmatter.date.slice(0, 4)))];

  return (
    <main className="pt-24">
      <Section h1
        id="blog"
        eyebrow={`Blog · ${posts.length} posts · RSS`}
        title="Where SAP is heading."
        intro={
          <>
            One post on the 1st of every month: what changed in SAP the month before, and what it means if you build
            on it. Subscribe with{" "}
            <a href="/blog/rss.xml" className="text-foreground underline decoration-foreground/30 underline-offset-4">
              RSS
            </a>
            .
          </>
        }
      >
        {years.map((year) => (
          <section key={year} aria-labelledby={`y${year}`} className="mb-12">
            <h3 id={`y${year}`} className="label mb-2 text-dim">
              {year}
            </h3>
            <ul className="divide-y divide-border border-y border-border">
              {posts
                .filter((p) => p.frontmatter.date.startsWith(year))
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group grid gap-1 py-5 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6"
                    >
                      <span className="pt-1 font-mono text-[12px] text-dim">{formatDate(p.frontmatter.date)}</span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[17px] leading-snug font-bold group-hover:text-brand">
                          {p.frontmatter.title}
                        </span>
                        <span className="mt-1.5 block text-[15px] leading-relaxed text-muted-foreground">
                          {p.frontmatter.description}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </Section>
    </main>
  );
}
