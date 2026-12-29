/**
 * bun run test:practice
 * Runs every solution against its tests, and checks that the starter code fails.
 */
import { run } from "../engine/abap";
import { OTHER_DATA, PRACTICE_DATA, query } from "../engine/odata";
import { xpath } from "../engine/xpath";
import { getChallenges } from "../lib/practice";
import { runnable, SNIPPETS } from "../lib/reference";

let bad = 0;
const report = (name: string, message: string) => {
  bad++;
  console.log(`FAIL ${name}\n     ${message.split("\n").join("\n     ")}`);
};

const only = process.argv[2];
for (const c of getChallenges().filter((x) => !only || x.slug.includes(only))) {
  const name = `${c.number} ${c.slug}`;
  if (!c.problem || !c.solution || !c.hints.length || !c.why) report(name, "a section is missing");
  if (c.engine === "abap") {
    const good = await run(c.solution, c.tests);
    if (good.problems.length || good.error) report(name, good.error ?? good.problems.map((p) => `${p.line}: ${p.message}`).join("\n"));
    for (const t of good.tests) if (!t.ok) report(name, `${t.name}: expected ${JSON.stringify(t.expect)}, got ${JSON.stringify(t.got)} ${t.error ?? ""}`);
    if (c.tests.length < 2) report(name, "needs at least two tests");
    const start = await run(c.starter, c.tests);
    if (start.problems.length) report(name, `the starter has syntax errors: ${start.problems[0].line}: ${start.problems[0].message}`);
    if (start.tests.length && start.tests.every((t) => t.ok)) report(name, "the starter already passes");
  } else if (c.engine === "odata") {
    for (const data of [PRACTICE_DATA, OTHER_DATA]) {
      if (c.slug === "odata-one-job" && data === OTHER_DATA) continue;
      try {
        const text = JSON.stringify(query(c.solution, data));
        if (data === PRACTICE_DATA && (text.includes('"value":[]') || text === "0")) report(name, "the solution returns nothing");
      } catch (e) {
        report(name, (e as Error).message);
      }
    }
  } else {
    const answers = c.documents.map((d) => xpath(c.solution, d.xml, { namespaces: c.namespaces, condition: c.condition }));
    answers.forEach((a, i) => a.error && report(name, `${c.documents[i].name}: ${a.error}`));
    if (!answers[0]?.items.length) report(name, "the solution finds nothing in the first document");
    if (process.argv.includes("--show")) console.log(name, answers.map((a) => a.items));
  }
}
for (const s of only ? [] : SNIPPETS) {
  const r = await run(runnable(s), []);
  const wrong = r.problems.map((p) => `${p.line}: ${p.message}`).join("\n") || r.error || (r.output ? "" : "no output");
  if (wrong) report(`cheat sheet: ${s.title}`, wrong);
  else if (process.argv.includes("--show")) console.log(s.title, "=>", r.output.replace(/\n/g, " | "));
}
console.log(bad ? `${bad} problems` : "all challenges pass");
process.exit(bad ? 1 : 0);
