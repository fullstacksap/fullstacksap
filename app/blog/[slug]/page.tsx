import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import { mdxComponents } from "@/lib/mdx-components";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

// Pre-renders every post to static HTML at build time.
export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug);
  const url = `${SITE_URL}/blog/${post.slug}`;
  // If you cross-post to Medium/Substack and want this site to hold the
  // canonical SEO value, leave canonicalUrl blank in frontmatter. If this
  // article's canonical home is actually elsewhere, set it there instead.
  const canonical = post.frontmatter.canonicalUrl || url;

  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      url,
      type: "article",
      publishedTime: post.frontmatter.date,
      tags: post.frontmatter.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.frontmatter.title,
      description: post.frontmatter.description,
    },
  };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const slugs = getPostSlugs();
  if (!slugs.includes(params.slug)) notFound();

  const post = getPostBySlug(params.slug);
  const url = `${SITE_URL}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    datePublished: post.frontmatter.date,
    author: {
      "@type": "Person",
      name: "Ariff Azman",
    },
    mainEntityOfPage: url,
    keywords: post.frontmatter.tags?.join(", "),
  };

  return (
    <article className="blog-post">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="blog-post-header">
        <h1>{post.frontmatter.title}</h1>
        <p className="blog-post-meta">
          {post.frontmatter.date} · {post.readingTime} min read
        </p>
        <ul className="blog-post-tags">
          {post.frontmatter.tags?.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </header>

      <div className="blog-post-content">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
              rehypePlugins: [rehypeSlug],
            },
          }}
        />
      </div>
    </article>
  );
}
