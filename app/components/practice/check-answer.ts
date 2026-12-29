import type { TestCase, TestResult } from "@/engine/abap";
import type { Engine } from "@/lib/practice";

export type Spec = {
  engine: Engine;
  solution: string;
  tests: TestCase[];
  documents: { name: string; xml: string }[];
  namespaces?: Record<string, string>;
  condition: boolean;
};

export type Outcome = {
  tests: TestResult[];
  /** What the learner's answer returned, for OData and XPath. */
  output?: string;
  error?: string;
};

type Json = unknown;
/** Same content, whatever the order of the fields. Row order counts only when the task sorts. */
function normal(v: Json, sorted: boolean): Json {
  if (Array.isArray(v)) {
    const rows = v.map((x) => normal(x, sorted));
    return sorted ? rows : rows.map((r) => JSON.stringify(r)).sort();
  }
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : 1)).map(([k, x]) => [k, normal(x, sorted)]));
  return v;
}

const pretty = (v: Json) => (typeof v === "object" ? JSON.stringify(v, null, 2) : String(v));

export async function checkOData(input: string, spec: Spec): Promise<Outcome> {
  const { query, PRACTICE_DATA, OTHER_DATA } = await import("@/engine/odata");
  const sorted = spec.solution.includes("$orderby");
  const byKey = /^\w+\(/.test(spec.solution);
  let output: string;
  try {
    output = pretty(query(input));
  } catch (e) {
    return { tests: [], error: (e as Error).message };
  }
  const sets = [
    ["The rows you see", PRACTICE_DATA],
    ["Other rows, same fields", OTHER_DATA],
  ] as const;
  const tests = sets.slice(0, byKey ? 1 : 2).map(([name, data]) => {
    const start = performance.now();
    const expected = query(spec.solution, data);
    let got: Json;
    let error: string | undefined;
    try {
      got = query(input, data);
    } catch (e) {
      error = (e as Error).message;
    }
    return {
      name,
      ok: !error && JSON.stringify(normal(got, sorted)) === JSON.stringify(normal(expected, sorted)),
      got: error ? "" : JSON.stringify(got),
      expect: JSON.stringify(expected),
      error,
      ms: performance.now() - start,
    };
  });
  return { tests, output };
}

export async function checkXPath(input: string, spec: Spec): Promise<Outcome> {
  const { xpath } = await import("@/engine/xpath");
  const options = { namespaces: spec.namespaces, condition: spec.condition };
  const first = xpath(input, spec.documents[0].xml, options);
  if (first.error) return { tests: [], error: first.error };
  const tests = spec.documents.map((d) => {
    const start = performance.now();
    const expected = xpath(spec.solution, d.xml, options).items.join("\n");
    const mine = xpath(input, d.xml, options);
    const got = mine.items.join("\n");
    return { name: `${d.name}.xml`, ok: !mine.error && got === expected, got: got || "nothing", expect: expected || "nothing", error: mine.error, ms: performance.now() - start };
  });
  return { tests, output: first.items.join("\n") || "nothing" };
}

export async function checkAbapAnswer(source: string, spec: Spec): Promise<Outcome & { problems: import("@/engine/abap").Problem[] }> {
  const { runAbap } = await import("@/lib/abap-client");
  const r = await runAbap(source, spec.tests);
  return { tests: r.tests, error: r.error, problems: r.problems, output: r.output || undefined };
}
