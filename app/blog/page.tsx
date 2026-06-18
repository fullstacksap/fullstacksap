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

export default function BlogIndexPage({
  searchParams,
}: {
  searchParams: { tag?: string };
}) {
  const allPosts = getAllPosts();
  const tags = getAllTags();
  const activeTag = searchParams.tag;

  const posts = activeTag
    ? allPosts.filter((post) => post.frontmatter.tags?.includes(activeTag))
    : allPosts;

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

      <ul className="blog-post-list">
        {posts.map((post) => (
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

      {posts.length === 0 && <p>No posts found for this tag.</p>}
    </main>
  );
}
