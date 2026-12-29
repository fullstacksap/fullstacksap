import { OG_CONTENT_TYPE, OG_SIZE, ogImage } from "@/lib/og";
import { formatDate, getAllPosts, getPost } from "@/lib/blog";

export const alt = "fullstackSAP blog post";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  return ogImage({
    wears: "blog",
    eyebrow: `Blog, ${p ? formatDate(p.frontmatter.date) : ""}`,
    title: p?.frontmatter.title ?? "Blog",
    description: p?.frontmatter.description,
  });
}
