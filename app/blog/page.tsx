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
    <main className="pt-20">
      <Section
        h1
        id="blog"
        eyebrow={`${posts.length} posts`}
        title="Where SAP is heading."
        intro={
          <>
            One post on the 1st of every month: what changed in SAP the month before, and what it means if you build
            on it. Subscribe with{" "}
            <a href="/blog/rss.xml" className="underline">
              RSS
            </a>
            .
          </>
        }
      >
        {years.map((year) => (
          <section key={year} aria-labelledby={`y${year}`} className="mb-12">
            <h2 id={`y${year}`} className="mb-4 text-[30px] font-extrabold">
              {year}
            </h2>
            <ul className="grid gap-3">
              {posts
                .filter((p) => p.frontmatter.date.startsWith(year))
                .map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/blog/${p.slug}`}
                      className="group grid gap-1 rounded-[22px] border border-border bg-card p-5 transition-colors hover:border-brand md:grid-cols-[8rem_minmax(0,1fr)] md:gap-6 md:p-6 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span className="pt-1 text-[14px] text-dim">{formatDate(p.frontmatter.date)}</span>
                      <span className="min-w-0">
                        <span className="block font-heading tracking-[-0.015em] text-[23px] leading-[1.15] font-bold group-hover:text-brand">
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
