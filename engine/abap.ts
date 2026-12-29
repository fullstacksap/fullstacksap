/**
 * Runs ABAP without an SAP system: abaplint checks it, the open-source transpiler
 * turns it into JavaScript, and SQLite plays the database.
 * github.com/abaplint/abaplint and github.com/abaplint/transpiler, both MIT.
 *
 * Runs in a Web Worker in the browser and directly in Bun for the tests.
 */
import * as abaplint from "@abaplint/core";
import { Transpiler } from "@abaplint/transpiler";
import runtime from "@abaplint/runtime";
import { SQLiteDatabaseClient } from "@abaplint/database-sqlite";
import { LIBRARY } from "./library";
import { TABLES, insertSql, tableXml } from "./tables";

export type Problem = { line: number; column: number; endLine: number; endColumn: number; message: string };
export type TestCase = { name: string; code: string; expect: string; timeLimit?: number };
export type TestResult = { name: string; ok: boolean; got: string; expect: string; error?: string; ms: number };
export type RunResult = { problems: Problem[]; tests: TestResult[]; output: string; error?: string; ms: number };

const DRIVER = "zfss_driver";
const NAME = /^\s*CLASS\s+([a-z_0-9]+)\s+DEFINITION/im;

/** abapGit file name for what the learner wrote. */
export function fileName(source: string): string {
  if (/^\s*(REPORT|PROGRAM)\b/im.test(source)) return `${/^\s*(?:REPORT|PROGRAM)\s+([a-z_0-9]+)/im.exec(source)?.[1]?.toLowerCase() ?? "zmain"}.prog.abap`;
  return `${NAME.exec(source)?.[1]?.toLowerCase() ?? "zcl_solution"}.clas.abap`;
}

const CHECK = new abaplint.Config(
  JSON.stringify({
    global: { files: "/**/*.*" },
    syntax: { version: "open-abap", errorNamespace: "." },
    rules: { parser_error: true, check_syntax: true, unknown_types: true },
  })
);

function registry(files: [string, string][], config?: abaplint.Config) {
  const reg = new abaplint.Registry(config);
  reg.addFiles([...LIBRARY, ...TABLES.map((t): [string, string] => [`${t.name}.tabl.xml`, tableXml(t)]), ...files].map(([n, s]) => new abaplint.MemoryFile(n, s)));
  return reg;
}

/** abaplint's wording is for ABAP developers who know abaplint. This is for beginners. */
function friendly(message: string): string {
  if (/^Statement does not exist/.test(message)) return "ABAP doesn't know this statement. Check the spelling, and the full stop at the end of this line and the one before.";
  const name = /^"([^"]+)" not found/.exec(message)?.[1];
  return name ? `"${name}" isn't declared here.` : message;
}

/** What the syntax check says about the learner's code. */
export function check(source: string): Problem[] {
  const file = fileName(source);
  const seen = new Set<string>();
  return registry([[file, source]], CHECK)
    .parse()
    .findIssues()
    .filter((i) => i.getFilename() === file)
    .map((i) => ({
      line: i.getStart().getRow(),
      column: i.getStart().getCol(),
      endLine: i.getEnd().getRow(),
      endColumn: i.getEnd().getCol(),
      message: friendly(i.getMessage()),
    }))
    .filter((p) => {
      const key = `${p.line}:${p.message}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => a.line - b.line || a.column - b.column);
}

/**
 * The transpiler writes `catch (e)`, which hides an ABAP variable called e.
 * Rename the JavaScript one.
 */
const fixCatch = (js: string) =>
  js
    .replace(/catch \(e\) \{(\s*)if \((.*?)\) \{(\s*)([\w.$[\]"']+)\.set\(e\);/g, (_, a, cond, b, target) => `catch ($ex) {${a}if (${cond.replaceAll("e instanceof", "$ex instanceof")}) {${b}${target}.set($ex);`)
    .replace(/catch \(e\) \{(\s*)if \((.*?)\) \{/g, (_, a, cond) => `catch ($ex) {${a}if (${cond.replaceAll("e instanceof", "$ex instanceof")}) {`)
    .replace(/\} else if \((.*?e instanceof.*?)\) \{(\s*)([\w.$[\]"']+)\.set\(e\);/g, (_, cond, b, target) => `} else if (${cond.replaceAll("e instanceof", "$ex instanceof")}) {${b}${target}.set($ex);`)
    .replace(/\} else if \((.*?\be instanceof.*?)\) \{/g, (_, cond) => `} else if (${cond.replaceAll(/\be instanceof/g, "$ex instanceof")}) {`)
    .replaceAll("throw e;", "throw $ex;");

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Any = any;

const describe = async (e: Any): Promise<string> => {
  const name = e?.constructor?.INTERNAL_NAME as string | undefined;
  if (name) {
    const text = (await e.if_message$get_text?.())?.get?.() ?? "";
    return `${name.split("-").pop()}: ${text}`;
  }
  const message = String(e?.message ?? e);
  return /Maximum call stack/.test(message) ? "The method calls itself without an end." : message;
};

const clean = (js: string) => fixCatch(js).replace(/^export /gm, "").replace(/^import .*$/gm, "");
const parentOf = (js: string) => /^class \w+ extends (\w+)/m.exec(js)?.[1];

const ORDER = (n: string) => (n.endsWith(".type") ? 0 : n.startsWith("IF_") || n.startsWith("ZIF_") ? 1 : 2);

/** Superclasses must be defined before their subclasses. */
function sortObjects(objects: Any[]) {
  const byName = new Map(objects.map((o) => [o.object.name.toUpperCase(), o]));
  const done = new Set<string>();
  const out: Any[] = [];
  const visit = (o: Any) => {
    const name = o.object.name.toUpperCase();
    if (done.has(name)) return;
    done.add(name);
    const parent = parentOf(clean(o.chunk.getCode()))?.toUpperCase();
    if (parent && byName.has(parent)) visit(byName.get(parent));
    out.push(o);
  };
  [...objects].sort((a, b) => ORDER(a.object.name) - ORDER(b.object.name)).forEach(visit);
  return out;
}

const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;

export type EngineOptions = { wasmUrl?: string };

export async function run(source: string, tests: TestCase[], options: EngineOptions = {}): Promise<RunResult> {
  const started = performance.now();
  const result: RunResult = { problems: check(source), tests: [], output: "", ms: 0 };
  const finish = () => ({ ...result, ms: Math.round(performance.now() - started) });
  if (result.problems.length) return finish();

  const file = fileName(source);
  const isReport = file.endsWith(".prog.abap");
  const files: [string, string][] = [[file, source]];
  if (tests.length) {
    files.push([
      `${DRIVER}.prog.abap`,
      [
        `REPORT ${DRIVER}.`,
        "CLASS lcl_tests DEFINITION.",
        "  PUBLIC SECTION.",
        ...tests.map((_, i) => `    CLASS-METHODS t${i} RAISING cx_root.`),
        "ENDCLASS.",
        "CLASS lcl_tests IMPLEMENTATION.",
        ...tests.flatMap((t, i) => [`  METHOD t${i}.`, t.code, "  ENDMETHOD."]),
        "ENDCLASS.",
      ].join("\n"),
    ]);
  }

  let objects: Any[];
  let schema: string[];
  try {
    const out = (await new Transpiler({ addCommonJS: false, addFilenames: false }).run(registry(files))) as Any;
    objects = sortObjects(out.objects);
    schema = out.databaseSetup.schemas.sqlite;
  } catch (e) {
    // Errors in the test call mean the method is missing or has another signature.
    const lines = String((e as Error).message).split("\n");
    result.error = lines.some((l) => l.includes(DRIVER))
      ? `The tests can't call your code. Keep the class name, the method name and its parameters as they were.\n${lines[0].replace(/, zfss_driver.*$/, "")}`
      : lines.some((l) => l.includes("SELECT_todo"))
        ? "The browser version can't work out the type of a calculated column, such as COUNT( * ). Declare the table with TYPES first, then select into it. A real system accepts the inline version."
        : lines.slice(0, 3).join("\n");
    return finish();
  }

  let buffer = "";
  const abap = new (runtime as Any).ABAP({
    console: { add: (t: string) => { buffer += t; }, clear: () => { buffer = ""; }, get: () => buffer, isEmpty: () => buffer === "" },
  });
  (globalThis as Any).abap = abap;
  const db = new SQLiteDatabaseClient(options.wasmUrl ? { sqlJs: { locateFile: () => options.wasmUrl! } as Any } : undefined);
  abap.context.databaseConnections["DEFAULT"] = db;
  await db.connect();
  await db.execute(schema);
  const seed = () => db.execute(TABLES.flatMap(insertSql));
  await seed();

  const main = file.replace(/\..*$/, "").toUpperCase();
  let program: Any;
  for (const o of objects) {
    if (isReport && o.object.name.toUpperCase() === main) {
      program = o;
      continue;
    }
    // Every class registers itself in abap.Classes, so a superclass is looked up there.
    const js = clean(o.chunk.getCode());
    const parent = parentOf(js);
    const head = parent && abap.Classes[parent.toUpperCase()] ? `const ${parent} = abap.Classes['${parent.toUpperCase()}'];\n` : "";
    await new AsyncFunction("abap", head + js)(abap);
  }

  if (isReport) {
    try {
      await new AsyncFunction("abap", clean(program.chunk.getCode()))(abap);
    } catch (e) {
      result.error = await describe(e);
    }
    result.output = buffer.replace(/^\n/, "");
  }

  // A class for the ADT console: F9 in a real system, `main` here.
  if (!isReport && !tests.length) {
    if (!/INTERFACES\s+if_oo_adt_classrun\s*\./i.test(source)) result.error = "There's nothing to start. Add a REPORT with a few statements, or a class with INTERFACES if_oo_adt_classrun.";
    else {
      try {
        const start = async (name: string) => await new abap.Classes[name]().constructor_();
        const out = new abap.types.ABAPObject({ qualifiedName: "ZCL_FSS_CONSOLE", RTTIName: "\\CLASS=ZCL_FSS_CONSOLE" });
        out.set(await start("ZCL_FSS_CONSOLE"));
        await (await start(main)).if_oo_adt_classrun$main({ out });
      } catch (e) {
        result.error = await describe(e);
      }
      result.output = buffer.replace(/^\n/, "");
    }
  }

  for (const [i, t] of tests.entries()) {
    buffer = "";
    const start = performance.now();
    let error: string | undefined;
    try {
      await abap.Classes[`PROG-${DRIVER.toUpperCase()}-LCL_TESTS`][`t${i}`]();
    } catch (e) {
      error = await describe(e);
    }
    const ms = Math.round(performance.now() - start);
    const got = buffer.replace(/^\n/, "").split("\n").map((l) => l.trimEnd()).join("\n").trimEnd();
    if (!error && t.timeLimit && ms > t.timeLimit) error = `Right answer, too slow: ${ms} ms. The limit is ${t.timeLimit} ms.`;
    result.tests.push({ name: t.name, ok: !error && got === t.expect, got, expect: t.expect, error, ms });
  }
  return finish();
}
