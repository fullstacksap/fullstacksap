import fs from "fs";
import path from "path";
import matter from "gray-matter";

const GUIDES_DIR = path.join(process.cwd(), "content/guides");

/** Deployments a lesson applies to (see sap-lesson-author). */
export type Deployment = "public-cloud" | "private-cloud" | "on-premise" | "btp";

/**
 * Lesson frontmatter. File: content/guides/<path>/<NN>-<slug>.mdx, NN = order.
 * `status: upcoming` lessons need only title, summary, path and status.
 */
export interface LessonFrontmatter {
  title: string;
  summary: string;
  path: string;
  status: "live" | "upcoming";
  level?: number;
  duration?: number;
  prerequisites?: string[];
  tools?: string[];
  appliesTo?: Deployment[];
  lastVerified?: string;
}

export interface Lesson {
  track: string;
  slug: string;
  order: number;
  live: boolean;
  frontmatter: LessonFrontmatter;
  content: string;
  readingTime: number;
}

function readLesson(track: string, file: string): Lesson {
  const raw = fs.readFileSync(path.join(GUIDES_DIR, track, file), "utf8");
  const { data, content } = matter(raw);
  const [, num, slug] = file.match(/^(\d+)-(.+)\.mdx$/) ?? [];
  const fm = data as LessonFrontmatter;
  // gray-matter turns an unquoted YAML date into a Date.
  if ((fm.lastVerified as unknown) instanceof Date) {
    fm.lastVerified = (fm.lastVerified as unknown as Date).toISOString().slice(0, 10);
  }
  const words = content.trim() ? content.trim().split(/\s+/).length : 0;
  return {
    track,
    slug,
    order: Number(num),
    live: fm.status === "live",
    frontmatter: fm,
    content,
    readingTime: fm.duration ?? Math.max(1, Math.ceil(words / 200)),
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

export const getPublishedLessons = (track: string) => getLessons(track).filter((l) => l.live);

export const isTrackOpen = (track: string) => getPublishedLessons(track).length > 0;
