/** The rules for joining what two devices did. Part of `bun run test:content`. */
import { clean, merge, same, type Work } from "../lib/merge";

const work = (w: Partial<Record<keyof Work, unknown>>) => clean(w);
let failed = 0;
const check = (what: string, got: unknown, want: unknown) => {
  if (same(got, want)) return;
  failed++;
  console.error(`✗ ${what}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`);
};

const A = "sap-basics/a";
const B = "sap-basics/b";
const lessons = (base: object, mine: object, theirs: object) => merge(work({ progress: base }), work({ progress: mine }), work({ progress: theirs })).progress;

check("first sign-in keeps both sides", merge({}, work({ progress: { [A]: "2026-12-01" } }), work({ progress: { [B]: "2026-12-02" } })).progress, { [A]: "2026-12-01", [B]: "2026-12-02" });
check("a lesson un-ticked here stays un-ticked", lessons({ [A]: "2026-12-01" }, {}, { [A]: "2026-12-01" }), {});
check("a lesson un-ticked elsewhere goes here too", lessons({ [A]: "2026-12-01" }, { [A]: "2026-12-01" }, {}), {});
check("done on two devices: the first day counts", lessons({}, { [A]: "2026-12-05" }, { [A]: "2026-12-03" }), { [A]: "2026-12-03" });

const days = (base: number, mine: number, theirs: number) => merge(work({ activity: { days: { "2026-12-30": base } } }), work({ activity: { days: { "2026-12-30": mine } } }), work({ activity: { days: { "2026-12-30": theirs } } })).activity;
check("one day on two devices adds up", days(2, 3, 5), { days: { "2026-12-30": 6 } });
check("nothing new, nothing added", days(4, 4, 4), { days: { "2026-12-30": 4 } });

const certs = (base: object, mine: object, theirs: object) => merge(work({ certs: base }), work({ certs: mine }), work({ certs: theirs })).certs as { best: object; points: object };
check("the best exam wins", certs({ best: { x: 50 } }, { best: { x: 70 } }, { best: { x: 65 } }).best, { x: 70 });
check("ticks changed here win", certs({ points: { "x/1": [0] } }, { points: { "x/1": [0, 2] } }, { points: { "x/1": [0] } }).points, { "x/1": [0, 2] });

const code = (base: string, mine: string, theirs: string) => merge(work({ practice: { code: { p: base } } }), work({ practice: { code: { p: mine } } }), work({ practice: { code: { p: theirs } } })).practice?.code;
check("code changed only elsewhere comes here", code("old", "old", "new"), { p: "new" });
check("code changed on both sides: this browser wins", code("old", "mine", "theirs"), { p: "mine" });

const once = merge(work({ progress: { [A]: "2026-12-01" } }), work({ progress: { [B]: "2026-12-02" } }), work({ progress: { [A]: "2026-12-01" }, edition: { edition: "public-cloud" } }));
check("a second sync changes nothing", merge(once, once, once), once);

const dirty = clean(JSON.parse(`{"progress":{"${A}":"2026-12-01","${B}":"<script>","__proto__":"2026-12-01","x y":"2026-12-01"},"certs":{"best":{"x":900,"y":80}},"practice":{"code":{"big":"${"x".repeat(20_001)}"}},"other":{"a":1}}`));
check("only known things of the right type are stored", dirty, { progress: { [A]: "2026-12-01" }, activity: { days: {} }, certs: { answers: {}, best: { y: 80 }, points: {} }, practice: { solved: {}, code: {} }, edition: { edition: null } });
check("nonsense becomes nothing", clean("nonsense"), {});

if (failed) process.exit(1);
console.log("two devices join as they should");
