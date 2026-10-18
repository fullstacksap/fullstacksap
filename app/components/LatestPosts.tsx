import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import Section from "./Section";

const mono = "font-mono uppercase tracking-[0.14em]";

// gray-matter turns an unquoted YAML date into a Date object, so normalise.
function dateText(d: unknown): string {
  if (d instanceof Date) return d.toISOString().slice(0, 10);
  return String(d ?? "");
}

/** Hidden until at least one published post exists. */
export default function LatestPosts() {
  const posts = getAllPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <Section
      id="blog"
      eyebrow="Blog"
      title="Latest from the blog."
      action={
        <Link href="/blog" className={`text-[11px] text-brand hover:underline ${mono}`}>
          All posts →
        </Link>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {posts.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/blog/${p.slug}`}
              className="group block h-full border border-border bg-card/40 p-5 transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <p className={`mb-3 flex flex-wrap gap-x-3 text-[10px] text-dim ${mono}`}>
                {p.frontmatter.status && (
                  <span className="text-brand">{p.frontmatter.status}</span>
                )}
                <span>{dateText(p.frontmatter.date)}</span>
                <span>{p.readingTime} min</span>
              </p>
              <h3 className="mb-2 text-lg leading-snug font-bold group-hover:text-brand">
                {p.frontmatter.title}
              </h3>
              <p className="text-[15px] text-muted-foreground">
                {p.frontmatter.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
