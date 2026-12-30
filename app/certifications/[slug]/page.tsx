import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import Md from "@/app/components/mdx/Md";
import Quiz from "@/app/components/certifications/Quiz";
import TaskCard from "@/app/components/certifications/TaskCard";
import { CERTS_CHECKED, getCertification, getCertifications, TYPE_LABEL } from "@/lib/certifications";
import { getPublishedLessons } from "@/lib/guides";
import { ENGINES, getChallenges } from "@/lib/practice";
import { absoluteUrl, breadcrumbs, ORGANIZATION, pageMetadata } from "@/lib/seo";
import { TRACKS } from "@/lib/tracks";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => getCertifications().map(({ slug }) => ({ slug }));

const describe = (c: NonNullable<ReturnType<typeof getCertification>>) =>
  `Free practice for ${c.code}: ${c.tasks.length} ${c.type === "system" ? "mock tasks with a checklist" : "scenarios to answer out loud"} and ${c.questions.length} original questions with explanations.`;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCertification((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.code} practice: ${c.title}`, description: describe(c), path: `/certifications/${c.slug}`, ownImage: true });
}

export default async function CertificationPage({ params }: Params) {
  const { slug } = await params;
  const c = getCertification(slug);
  if (!c) notFound();
  const scenario = c.type === "scenario";
  const titles = Object.fromEntries(TRACKS.flatMap((t) => getPublishedLessons(t.slug).map((l) => [`${t.slug}/${l.slug}`, l.frontmatter.title])));
  const challenges = c.practice ? getChallenges().filter((x) => x.engine === c.practice).length : 0;
  const facts = [
    ["Format", TYPE_LABEL[c.type]],
    ["Time", `${c.hours} hours`],
    ["Pass score", `${c.pass}%`],
    ["Checked", CERTS_CHECKED],
  ];

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Certifications", path: "/certifications" },
            { name: c.code, path: `/certifications/${slug}` },
          ]),
          { "@type": "LearningResource", name: `${c.code} practice: ${c.title}`, description: describe(c), url: absoluteUrl(`/certifications/${slug}`), learningResourceType: "Practice exam", isAccessibleForFree: true, provider: ORGANIZATION },
        ]}
      />
      <Section
        h1
        id="exam"
        eyebrow={
          <>
            <Link href="/certifications" className="transition-colors hover:text-foreground">Certifications</Link>{" "}
            · {c.code}
          </>
        }
        title={c.title}
        intro={c.note}
      >
        <dl className="mb-14 flex flex-wrap gap-x-14 gap-y-5">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="label text-dim">{k}</dt>
              <dd className="text-[15px] font-medium">{v}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div className="practice-text">
            <Md>{c.intro}</Md>
          </div>
          <div className="text-[14px] leading-relaxed text-muted-foreground">
            <h2 className="label mb-2 text-dim">What SAP tests</h2>
            <ul className="blog-ul">
              {c.topics.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <h2 className="label mt-6 mb-2 text-dim">Prepare with</h2>
            <ul className="blog-ul">
              {c.paths.map((p) => (
                <li key={p}>
                  <Link href={`/guides/${p}`} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                    {TRACKS.find((t) => t.slug === p)?.title}
                  </Link>
                </li>
              ))}
              {challenges > 0 && (
                <li>
                  <Link href="/practice" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                    {challenges} {ENGINES[c.practice as keyof typeof ENGINES]} challenges
                  </Link>
                </li>
              )}
              <li>
                <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                  The official exam page
                </a>
              </li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="questions" title="First, find the gaps." intro="The real exam has no questions like these. They tell you quickly which lesson you need before you spend an hour on a task.">
        <Quiz cert={slug} questions={c.questions} pass={c.pass} titles={titles} />
      </Section>

      <Section
        id="tasks"
        title={scenario ? "Then explain yourself." : "Then do it against the clock."}
        intro={
          scenario
            ? "Start the timer, read the situation, and answer out loud. After that, compare with the points a good answer makes."
            : "Each task has the size of a part of the exam. Tick a point only when you've seen it work."
        }
      >
        <div className="space-y-4">
          {c.tasks.map((t) => (
            <TaskCard key={t.id} cert={slug} task={t} scenario={scenario} />
          ))}
        </div>
      </Section>
    </main>
  );
}
