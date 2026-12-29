import { deflateRawSync } from "node:zlib";
import tcodes from "@/content/reference/tcodes.json";
import glossary from "@/content/reference/glossary.json";
import idocStatus from "@/content/reference/idoc-status.json";
import cheatSheet from "@/content/reference/abap-cheat-sheet.json";

export type Tcode = { code: string; name: string; area: string; what: string; when: string; now: string; related: string[] };
export type Term = { term: string; group: string; is: string; example: string; aka?: string; lesson?: string };
export type IdocStatus = { direction: "in" | "out"; status: string; kind: "ok" | "bad" | "wait" | "warn" | "info" | "created"; text: string; todo: string };
export type Snippet = { group: string; title: string; old: string; new: string; note: string; setup?: string };

export const TCODES = tcodes as Tcode[];
export const TERMS = glossary as Term[];
export const IDOC_STATUS = idocStatus as IdocStatus[];
export const SNIPPETS = cheatSheet as Snippet[];

export const tcodeSlug = (code: string) => code.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const termSlug = (term: string) => term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const getTcode = (slug: string) => TCODES.find((t) => tcodeSlug(t.code) === slug);

const NEEDS_JOBS = /\bjobs\b(?!\s*,)/;
/** The new version of a snippet as a whole program, with three jobs to work on. */
export function runnable(s: Snippet): string {
  const jobs = `TYPES: BEGIN OF ty_job,
         id    TYPE i,
         trade TYPE string,
         hours TYPE i,
       END OF ty_job,
       ty_jobs TYPE STANDARD TABLE OF ty_job WITH EMPTY KEY.
DATA(jobs) = VALUE ty_jobs( ( id = 1 trade = \`AIRCON\` hours = 6 )
                            ( id = 2 trade = \`PLUMBING\` hours = 2 )
                            ( id = 3 trade = \`AIRCON\` hours = 1 ) ).`;
  const needs = NEEDS_JOBS.test(s.new) && !s.new.includes("AS jobs");
  return ["REPORT zcheat_sheet.", s.setup, s.setup && "START-OF-SELECTION.", needs && jobs, s.new].filter(Boolean).join("\n\n");
}

/** Link that opens a program in the playground. Same format as lib/share.ts. */
export const playgroundLink = (code: string) => `/practice/playground#${deflateRawSync(Buffer.from(code)).toString("base64url")}`;
