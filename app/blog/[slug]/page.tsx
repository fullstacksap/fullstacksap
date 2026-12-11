import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import JsonLd from "../../components/JsonLd";
import { POST_AUTHOR, formatDate, getAllPosts, getPost } from "@/lib/blog";
import { mdxComponents } from "@/lib/mdx-components";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

const mono = "font-mono uppercase tracking-[0.14em]";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return pageMetadata({
    title: p?.frontmatter.title ?? "Post",
    description: p?.frontmatter.description ?? "",
    path: `/blog/${slug}`,
    type: "article",
    modifiedTime: p?.frontmatter.date,
    section: p?.frontmatter.series,
    ownImage: true,
  });
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const fm = p.frontmatter;
  const all = getAllPosts();
  const i = all.findIndex((x) => x.slug === slug);
  const newer = all[i - 1];
  const older = all[i + 1];

  return (
    <article className="blog-post">
      <JsonLd
        data={[
          {
            "@type": "BlogPosting",
            headline: fm.title,
            description: fm.description,
            datePublished: fm.date,
            url: absoluteUrl(`/blog/${slug}`),
            inLanguage: "en",
            keywords: fm.tags?.join(", "),
            author: { "@type": "Person", name: POST_AUTHOR.name, url: absoluteUrl(POST_AUTHOR.path) },
            publisher: ORGANIZATION,
          },
          breadcrumbs([
            { name: "Blog", path: "/blog" },
            { name: fm.title, path: `/blog/${slug}` },
          ]),
        ]}
      />
      <header className="blog-post-header">
        <p className={`mb-4 text-[11px] text-brand ${mono}`}>
          <Link href="/blog" className="hover:underline">
            Blog
          </Link>
          {fm.series && ` · ${fm.series}`}
        </p>
        <h1>{fm.title}</h1>
        <p className="blog-post-meta">
          <time dateTime={fm.date}>{formatDate(fm.date)}</time> · {p.readingTime} min ·{" "}
          <Link href={POST_AUTHOR.path} className="hover:text-foreground">
            {POST_AUTHOR.name}
          </Link>
        </p>
      </header>

      <div className="blog-post-content">
        <MDXRemote
          source={p.content}
          components={mdxComponents}
          options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
        />
      </div>

      <nav aria-label="More posts" className="mt-14 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
        {older ? (
          <Link href={`/blog/${older.slug}`} className="group block">
            <span className={`text-[10px] text-dim ${mono}`}>← Previous</span>
            <span className="mt-1 block font-mono text-[14px] font-bold group-hover:text-brand">{older.frontmatter.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {newer && (
          <Link href={`/blog/${newer.slug}`} className="group block sm:text-right">
            <span className={`text-[10px] text-dim ${mono}`}>Next →</span>
            <span className="mt-1 block font-mono text-[14px] font-bold group-hover:text-brand">{newer.frontmatter.title}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
