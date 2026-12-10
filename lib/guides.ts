import fs from "fs";
import path from "path";
import matter from "gray-matter";

const GUIDES_DIR = path.join(process.cwd(), "content/guides");

/**
 * One lesson = one file: content/guides/<track>/<NN>-<slug>.mdx
 * The NN prefix sets the order. `upcoming: true` lists the lesson (blurred)
 * without a page, so the roadmap is visible before the writing is done.
 */
export interface LessonFrontmatter {
  title: string;
  summary: string;
  upcoming?: boolean;
}

export interface Lesson {
  track: string;
  slug: string;
  order: number;
  frontmatter: LessonFrontmatter;
  content: string;
  readingTime: number;
}

function readLesson(track: string, file: string): Lesson {
  const raw = fs.readFileSync(path.join(GUIDES_DIR, track, file), "utf8");
  const { data, content } = matter(raw);
  const [, num, slug] = file.match(/^(\d+)-(.+)\.mdx$/) ?? [];
  const words = content.trim() ? content.trim().split(/\s+/).length : 0;
  return {
    track,
    slug,
    order: Number(num),
    frontmatter: data as LessonFrontmatter,
    content,
    readingTime: Math.max(1, Math.ceil(words / 200)),
  };
}

export function getLessons(track: string): Lesson[] {
  const dir = path.join(GUIDES_DIR, track);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /^\d+-.+\.mdx$/.test(f))
    .map((f) => readLesson(track, f))
    .sort((a, b) => a.order - b.order);
}

export const getPublishedLessons = (track: string) =>
  getLessons(track).filter((l) => !l.frontmatter.upcoming);

export const isTrackOpen = (track: string) => getPublishedLessons(track).length > 0;
