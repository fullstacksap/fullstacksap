import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { TestCase } from "@/engine/abap";

const DIR = path.join(process.cwd(), "content/practice");

export type Engine = "abap" | "odata" | "xpath";
export type Difficulty = "easy" | "medium" | "hard";

export type ChallengeMeta = {
  slug: string;
  number: number;
  title: string;
  engine: Engine;
  difficulty: Difficulty;
  topics: string[];
  /** Lesson that explains the idea, as path/slug. */
  lesson?: string;
};

export type Challenge = ChallengeMeta & {
  /** Markdown. */
  problem: string;
  starter: string;
  solution: string;
  tests: TestCase[];
  /** XPath only: the documents the expression runs against. */
  documents: { name: string; xml: string }[];
  namespaces?: Record<string, string>;
  /** XPath only: the answer is true or false. */
  condition: boolean;
  hints: string[];
  why: string;
};

export const ENGINES: Record<Engine, string> = { abap: "ABAP", odata: "OData", xpath: "XPath" };

function read(file: string): Challenge {
  const [, number, slug] = /^(\d+)-(.+)\.mdx$/.exec(file)!;
  const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
  const fences: { lang: string; label: string; code: string }[] = [];
  const text = content.replace(/^```(\w+) (\w+)\n([\s\S]*?)\n```$/gm, (_, lang, label, code) => {
    fences.push({ lang, label, code });
    return "";
  });
  const fence = (label: string) => fences.find((f) => f.label === label)?.code ?? "";
  const [problem, hints = "", why = ""] = text.split(/^## (?:Hints|Why it matters)$/m);
  return {
    slug,
    number: Number(number),
    title: data.title,
    engine: data.engine,
    difficulty: data.difficulty,
    topics: data.topics ?? [],
    lesson: data.lesson,
    namespaces: data.namespaces,
    condition: Boolean(data.condition),
    problem: problem.trim(),
    starter: fence("starter"),
    solution: fence("solution"),
    tests: fence("tests") ? JSON.parse(fence("tests")) : [],
    documents: fences.filter((f) => f.lang === "xml").map((f) => ({ name: f.label, xml: f.code })),
    hints: hints.trim().split(/\n?^- /m).map((h) => h.trim()).filter(Boolean),
    why: why.trim(),
  };
}

let cache: Challenge[] | undefined;
export function getChallenges(): Challenge[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .sort()
    .map(read);
  return cache;
}

export const getChallenge = (slug: string) => getChallenges().find((c) => c.slug === slug);

export const toMeta = ({ slug, number, title, engine, difficulty, topics, lesson }: Challenge): ChallengeMeta => ({ slug, number, title, engine, difficulty, topics, lesson });
