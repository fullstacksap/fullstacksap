/**
 * What a visitor has done, as one document. The same five stores as in the browser (localStorage),
 * and the rules for joining two versions of them. No browser and no server in here, so it's easy to test.
 */
export const STORES = {
  progress: "fss-progress-v1",
  activity: "fss-activity-v1",
  certs: "fss-certs-v1",
  practice: "fss-practice-v1",
  edition: "fss-edition-v1",
} as const;

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };
type Doc = { [key: string]: Json };
export type Work = { [store in keyof typeof STORES]?: Doc };

const isDoc = (v: unknown): v is Doc => typeof v === "object" && v !== null && !Array.isArray(v);

export function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => same(v, b[i]));
  if (!isDoc(a) || !isDoc(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((k) => k in b && same(a[k], b[k]));
}

/** Both sides changed the same thing. */
function decide(path: string, base: Json | undefined, mine: Json | undefined, theirs: Json | undefined): Json | undefined {
  // Deleted on one side and changed on the other: keep it.
  if (mine === undefined || theirs === undefined) return mine ?? theirs;
  if (typeof mine === "number" && typeof theirs === "number") {
    if (path.startsWith("activity/")) return mine + theirs - (typeof base === "number" ? base : 0); // two devices on one day add up
    return Math.max(mine, theirs); // the best exam
  }
  if (typeof mine === "string" && typeof theirs === "string" && /^(progress|practice\/solved)\//.test(path)) return mine < theirs ? mine : theirs; // done is done on the first day
  return mine; // your code, an answer: what you did last in this browser
}

/**
 * Three versions: `base` is what both sides had after the last sync. What only one side changed wins, so a lesson
 * you un-tick stays un-ticked. Without `base` (the first sign-in in a browser) everything from both sides is kept.
 */
function join(path: string, base: Json | undefined, mine: Json | undefined, theirs: Json | undefined): Json | undefined {
  if (same(mine, theirs) || same(theirs, base)) return mine;
  if (same(mine, base)) return theirs;
  if (!isDoc(mine) || !isDoc(theirs)) return decide(path, base, mine, theirs);
  const old = isDoc(base) ? base : {};
  const out: Doc = {};
  for (const key of new Set([...Object.keys(theirs), ...Object.keys(mine)])) {
    const value = join(path ? `${path}/${key}` : key, old[key], mine[key], theirs[key]);
    if (value !== undefined) out[key] = value;
  }
  return out;
}

export const merge = (base: Work, mine: Work, theirs: Work) => (join("", base as Doc, mine as Doc, theirs as Doc) ?? {}) as Work;

/* ---- What may be stored. The server checks this, because anybody can send anything. ---- */

export const MAX_BYTES = 256 * 1024;
const KEY = /^[A-Za-z0-9][\w./-]{0,119}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;

const day = (v: unknown) => typeof v === "string" && DAY.test(v);
const count = (v: unknown) => typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 100_000;
const ALLOWED: Record<string, (v: unknown) => boolean> = {
  progress: day,
  "activity/days": count,
  "certs/answers": (v) => typeof v === "boolean",
  "certs/best": (v) => count(v) && (v as number) <= 100,
  "certs/points": (v) => Array.isArray(v) && v.length <= 100 && v.every(count),
  "practice/solved": day,
  "practice/code": (v) => typeof v === "string" && v.length <= 20_000,
};
const only = (doc: unknown, ok: (v: unknown) => boolean): Doc => (isDoc(doc) ? Object.fromEntries(Object.entries(doc).filter(([k, v]) => KEY.test(k) && ok(v))) : {});

/** Everything that isn't one of the five stores, or has the wrong type, is left out. */
export function clean(input: unknown): Work {
  if (!isDoc(input)) return {};
  const part = (store: string, name: string) => only(isDoc(input[store]) ? (input[store] as Doc)[name] : null, ALLOWED[`${store}/${name}`]);
  const edition = isDoc(input.edition) ? input.edition.edition : null;
  return {
    progress: only(input.progress, ALLOWED.progress),
    activity: { days: part("activity", "days") },
    certs: { answers: part("certs", "answers"), best: part("certs", "best"), points: part("certs", "points") },
    practice: { solved: part("practice", "solved"), code: part("practice", "code") },
    edition: { edition: typeof edition === "string" && KEY.test(edition) ? edition : null },
  };
}
