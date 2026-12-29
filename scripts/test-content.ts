/** bun run test:content — checks what TypeScript can't: links between content files, and complete questions. */
import { getCertifications } from "../lib/certifications";
import { getPublishedLessons } from "../lib/guides";
import { getChallenges } from "../lib/practice";
import { TRACKS } from "../lib/tracks";

const problems: string[] = [];
const need = (ok: unknown, message: string) => ok || problems.push(message);
const lessons = new Set(TRACKS.flatMap((t) => getPublishedLessons(t.slug).map((l) => `${t.slug}/${l.slug}`)));

for (const c of getChallenges()) need(!c.lesson || lessons.has(c.lesson), `practice ${c.slug}: no lesson ${c.lesson}`);

for (const c of getCertifications()) {
  need(c.tasks.length && c.questions.length && c.intro, `${c.slug}: something is missing`);
  need(new Set(c.questions.map((q) => q.id)).size === c.questions.length, `${c.slug}: two questions start the same way`);
  for (const p of c.paths) need(TRACKS.some((t) => t.slug === p), `${c.slug}: no path ${p}`);
  for (const t of c.tasks) need(t.minutes > 0 && t.brief && t.points.length >= 3, `${c.slug}: task "${t.title}" is incomplete`);
  for (const q of c.questions) {
    need(q.options.length === 4 && q.options.filter((o) => o.right).length === 1, `${c.slug}: "${q.question}" needs four options and one right answer`);
    need(new Set(q.options.map((o) => o.text)).size === 4, `${c.slug}: "${q.question}" has the same option twice`);
    need(q.why, `${c.slug}: "${q.question}" has no explanation`);
    need(!q.lesson || lessons.has(q.lesson), `${c.slug}: no lesson ${q.lesson}`);
  }
}

console.log(problems.length ? problems.join("\n") : "content is complete");
process.exit(problems.length ? 1 : 0);
export {};
