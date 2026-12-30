import type { Metadata } from "next";
import Link from "next/link";
import Glide from "../components/Glide";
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
    <main>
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
          <section key={year} aria-labelledby={`y${year}`} className="mb-14 grid gap-x-6 md:grid-cols-[5rem_minmax(0,1fr)]">
            <h2 id={`y${year}`} className="py-4 font-mono text-[13px] font-normal text-dim">
              {year}
            </h2>
            <Glide className="-mx-3 md:-mx-4">
              <ul>
                {posts
                  .filter((p) => p.frontmatter.date.startsWith(year))
                  .map((p) => (
                    <li key={p.slug} className="border-b border-border last:border-0">
                      <Link data-row href={`/blog/${p.slug}`} className="row grid-cols-[minmax(0,1fr)_auto] gap-x-8 gap-y-1 px-3 py-4 md:px-4">
                        <span className="text-[15px] font-medium">{p.frontmatter.title}</span>
                        <span className="text-[13px] text-dim">{formatDate(p.frontmatter.date).replace(/ \d{4}$/, "")}</span>
                        <span className="max-w-2xl text-[14.5px] leading-normal text-pretty text-muted-foreground max-md:col-span-2">{p.frontmatter.description}</span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </Glide>
          </section>
        ))}
      </Section>
    </main>
  );
}
