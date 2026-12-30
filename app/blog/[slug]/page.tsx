import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import JsonLd from "../../components/JsonLd";
import { PageHead } from "../../components/Section";
import Toc from "../../components/Toc";
import { POST_AUTHOR, formatDate, getAllPosts, getPost } from "@/lib/blog";
import { headings } from "@/lib/headings";
import { mdxComponents } from "@/lib/mdx-components";
import { ORGANIZATION, absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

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
    <article className="shell">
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
      <PageHead
        id="post"
        eyebrow={
          <>
            <Link href="/blog">Blog</Link>, <time dateTime={fm.date}>{formatDate(fm.date)}</time> · {p.readingTime} min · <Link href={POST_AUTHOR.path}>{POST_AUTHOR.name}</Link>
          </>
        }
        title={fm.title}
        intro={
          <>
            {fm.description}
          </>
        }
      />
      <div className="lesson-columns">
        <Toc items={headings(p.content)} />
        <div className="min-w-0">
          <div className="blog-post-content">
            <MDXRemote
              source={p.content}
              components={mdxComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
            />
          </div>
          <nav aria-label="More posts" className="mt-14 grid gap-4 sm:grid-cols-2">
            {[older, newer].map((x, i) =>
              x ? (
                <Link key={x.slug} href={`/blog/${x.slug}`} className="block rounded-[12px] bg-surface p-5 transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                  <span className="text-[14px] text-dim">{i ? "Next post" : "Post before"}</span>
                  <span className="mt-1 block text-[16.5px] leading-[1.15] font-medium tracking-[-0.015em]">{x.frontmatter.title}</span>
                </Link>
              ) : (
                <span key={i} className="max-sm:hidden" />
              )
            )}
          </nav>
        </div>
      </div>
    </article>
  );
}
