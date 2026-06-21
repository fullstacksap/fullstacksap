import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Ariff Azman",
  description: "Notes on SAP, ABAP Cloud, and full-stack engineering.",
  alternates: {
    canonical: "/blog",
  },
};

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag: activeTag } = await searchParams;
  const allPosts = getAllPosts();
  const tags = getAllTags();

  const posts = activeTag
  ? allPosts.filter((post) => post.frontmatter.tags?.includes(activeTag))
  : allPosts;

// group posts by year — assumes `posts` is already sorted newest-first
const postsByYear = posts.reduce<Record<number, typeof posts>>((acc, post) => {
  const year = new Date(post.frontmatter.date).getFullYear();
  (acc[year] ??= []).push(post);
  return acc;
}, {});

const years = Object.keys(postsByYear)
  .map(Number)
  .sort((a, b) => b - a);

  return (
    <main className="blog-index">
      <h1>Blog</h1>

      {/* Filtering via ?tag= keeps these URLs crawlable and shareable,
          rather than client-side-only filtering that bots can't see. */}
      <nav className="blog-tag-filter" aria-label="Filter posts by tag">
        <Link href="/blog" className={!activeTag ? "active" : ""}>
          All
        </Link>
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/blog?tag=${encodeURIComponent(tag)}`}
            className={activeTag === tag ? "active" : ""}
          >
            {tag}
          </Link>
        ))}
      </nav>

{years.map((year) => (
  <section key={year} className="blog-year-group">
    <div className="blog-year-heading">
      {year}
      <span className="blog-year-count">
        {" "}— {postsByYear[year].length} post
        {postsByYear[year].length !== 1 ? "s" : ""}
      </span>
    </div>

    <ul className="blog-post-list">
      {postsByYear[year].map((post) => (
        <li key={post.slug} className="blog-post-list-item">
          <Link href={`/blog/${post.slug}`}>
            <h2>{post.frontmatter.title}</h2>
            <p>{post.frontmatter.description}</p>
            <span className="blog-post-meta">
              {post.frontmatter.date} · {post.readingTime} min read
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </section>
))}

{posts.length === 0 && <p>No posts found for this tag.</p>}
    </main>
  );
}
