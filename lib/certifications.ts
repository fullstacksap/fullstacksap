import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content/certifications");

export type Question = {
  id: string;
  topic: string;
  question: string;
  options: { text: string; right: boolean }[];
  why: string;
  /** path/lesson */
  lesson?: string;
};
export type Task = { id: string; title: string; minutes: number; brief: string; points: string[] };

export type Certification = {
  slug: string;
  code: string;
  title: string;
  note?: string;
  /** system: tasks in a real system. scenario: a talk with an AI avatar. */
  type: "system" | "scenario";
  pass: number;
  hours: number;
  topics: string[];
  url: string;
  paths: string[];
  practice?: string;
  order: number;
  intro: string;
  tasks: Task[];
  questions: Question[];
};

/** Facts from SAP's exam pages were read on this day. */
export const CERTS_CHECKED = "2026-12-29";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
const blocks = (s: string) => s.split(/^### /m).slice(1);

function read(file: string): Certification {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const [head, rawQuestions = ""] = content.split(/^## Questions$/m);
  const [intro, rawTasks = ""] = head.split(/^## (?:Tasks|Scenarios)$/m);
  const tasks = blocks(rawTasks).map((b) => {
    const [first, ...rest] = b.split("\n");
    const [title, minutes] = first.split("|").map((x) => x.trim());
    const body = rest.join("\n");
    return {
      id: slugify(title),
      title,
      minutes: Number(minutes),
      brief: body.split(/^- /m)[0].trim(),
      points: [...body.matchAll(/^- (.+)$/gm)].map((m) => m[1]),
    };
  });
  const questions = blocks(rawQuestions).map((b) => {
    const [, topic, question] = /^\[(.+?)\] (.+)/.exec(b)!;
    return {
      id: slugify(question),
      topic,
      question,
      options: [...b.matchAll(/^- \[(x| )\] (.+)$/gm)].map((m) => ({ text: m[2], right: m[1] === "x" })),
      why: /^> (.+)$/m.exec(b)?.[1] ?? "",
      lesson: /^= (.+)$/m.exec(b)?.[1],
    };
  });
  return { ...(data as Omit<Certification, "slug" | "intro" | "tasks" | "questions">), slug: file.replace(/\.mdx$/, ""), intro: intro.trim(), tasks, questions };
}

let cache: Certification[] | undefined;
export function getCertifications(): Certification[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(read)
    .sort((a, b) => a.order - b.order);
  return cache;
}
export const getCertification = (slug: string) => getCertifications().find((c) => c.slug === slug);
export const TYPE_LABEL = { system: "Tasks in a system", scenario: "Talk with an AI avatar" } as const;
