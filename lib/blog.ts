import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Blog posts: content/blog/<slug>.mdx. Written by Ariff, in the first person.
 * A post dated in the future stays hidden until a build on or after that date.
 */
const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface PostFrontmatter {
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  /** Groups posts, e.g. "SAP this month". */
  series?: string;
  draft?: boolean;
}

export interface Post {
  slug: string;
  frontmatter: PostFrontmatter;
  content: string;
  readingTime: number; // minutes
}

export const POST_AUTHOR = { name: "Ariff Azman", path: "/team" };

const today = () => new Date().toISOString().slice(0, 10);

function readPost(slug: string): Post {
  const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const fm = data as PostFrontmatter;
  // gray-matter turns an unquoted YAML date into a Date.
  if ((fm.date as unknown) instanceof Date) fm.date = (fm.date as unknown as Date).toISOString().slice(0, 10);
  const words = content.trim().split(/\s+/).length;
  return { slug, frontmatter: fm, content, readingTime: Math.max(1, Math.ceil(words / 220)) };
}

/** Published posts, newest first. */
export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readPost(f.replace(/\.mdx$/, "")))
    .filter((p) => !p.frontmatter.draft && p.frontmatter.date <= today())
    .sort((a, b) => (a.frontmatter.date > b.frontmatter.date ? -1 : 1));
}

export const getPost = (slug: string) => getAllPosts().find((p) => p.slug === slug);

/** "1 Jan 2026" */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
