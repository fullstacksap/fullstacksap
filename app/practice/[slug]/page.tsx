import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd";
import Md from "@/app/components/mdx/Md";
import DataTables from "@/app/components/practice/DataTables";
import Workspace from "@/app/components/practice/Workspace";
import { EngineTag, Level } from "@/app/components/practice/bits";
import { getPublishedLessons } from "@/lib/guides";
import { ENGINES, getChallenge, getChallenges } from "@/lib/practice";
import { absoluteUrl, breadcrumbs, ORGANIZATION, pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getChallenges().map(({ slug }) => ({ slug }));

const plain = (md: string) => md.replace(/[`*_]/g, "").replace(/\s+/g, " ").trim();
const summary = (md: string) => {
  const text = plain(md);
  return text.length <= 155 ? text : `${text.slice(0, 152).replace(/\s\S*$/, "")}…`;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getChallenge((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.title}: ${ENGINES[c.engine]} exercise`, description: summary(c.problem), path: `/practice/${c.slug}`, ownImage: true });
}

const FILES = { abap: "zcl_solution.clas.abap", odata: "GET /odata/v4/homecrew/", xpath: "XPath" };

export default async function ChallengePage({ params }: Params) {
  const { slug } = await params;
  const all = getChallenges();
  const index = all.findIndex((c) => c.slug === slug);
  const c = all[index];
  if (!c) notFound();
  const same = all.filter((x) => x.engine === c.engine);
  const next = same[same.indexOf(c) + 1] ?? all.find((x) => x.engine !== c.engine);
  const [track, lessonSlug] = c.lesson?.split("/") ?? [];
  const lesson = track ? getPublishedLessons(track).find((l) => l.slug === lessonSlug) : undefined;
  const usesDb = c.engine === "odata" || /zhc_/i.test(c.problem + c.solution);

  return (
    <main>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Practice", path: "/practice" },
            { name: c.title, path: `/practice/${slug}` },
          ]),
          {
            "@type": "LearningResource",
            name: c.title,
            description: summary(c.problem),
            url: absoluteUrl(`/practice/${slug}`),
            learningResourceType: "Coding exercise",
            educationalLevel: c.difficulty,
            teaches: c.topics,
            isAccessibleForFree: true,
            provider: ORGANIZATION,
          },
        ]}
      />
      <Workspace
        slug={slug}
        starter={c.starter}
        file={FILES[c.engine]}
        next={next && { slug: next.slug, title: next.title }}
        spec={{ engine: c.engine, solution: c.solution, tests: c.tests, documents: c.documents, namespaces: c.namespaces, condition: c.condition }}
        header={
          <>
            <p className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-dim">
              <Link href="/practice" className="transition-colors hover:text-foreground">Practice</Link>
              <span>#{c.number}</span>
              <Level level={c.difficulty} />
              <EngineTag engine={c.engine} />
            </p>
            <h1 className="mb-3 text-[18px] leading-tight font-medium">{c.title}</h1>
          </>
        }
        problem={
          <>
            <Md>{c.problem}</Md>
            {c.namespaces && (
              <p className="mb-4 font-mono text-[13px]">
                {Object.entries(c.namespaces).map(([p, uri]) => `${p} = ${uri}`)}
              </p>
            )}
            {c.documents.map((d) => (
              <Md key={d.name}>{`**${d.name}.xml**\n\n\`\`\`xml\n${d.xml}\n\`\`\``}</Md>
            ))}
            {lesson && (
              <p className="mt-6 border-t border-border pt-4 text-[14px] text-dim">
                New to this? Read{" "}
                <Link href={`/guides/${track}/${lesson.slug}`} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                  {lesson.frontmatter.title}
                </Link>{" "}
                first.
              </p>
            )}
          </>
        }
        hints={c.hints.map((h, i) => (
          <Md key={i}>{h}</Md>
        ))}
        data={usesDb ? <DataTables as={c.engine === "odata" ? "entities" : "tables"} /> : undefined}
        solution={<Md>{`\`\`\`${c.engine === "abap" ? "abap" : c.engine}\n${c.solution}\n\`\`\``}</Md>}
        why={
          <>
            <h2 className="mb-2 text-[15px] font-medium text-foreground">Why it matters</h2>
            <Md>{c.why}</Md>
          </>
        }
      />
    </main>
  );
}
