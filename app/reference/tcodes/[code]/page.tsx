import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import Inline from "@/app/components/Inline";
import { quietButton } from "@/app/components/practice/bits";
import { getPublishedLessons } from "@/lib/guides";
import { getTcode, TCODES, tcodeSlug } from "@/lib/reference";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { TRACKS } from "@/lib/tracks";

type Params = { params: Promise<{ code: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => TCODES.map((t) => ({ code: tcodeSlug(t.code) }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const t = getTcode((await params).code);
  if (!t) return {};
  return pageMetadata({ title: `${t.code}: ${t.name} (SAP tcode)`, description: `${t.what} ${t.when}`.replace(/`/g, "").slice(0, 158), path: `/reference/tcodes/${tcodeSlug(t.code)}` });
}

/** Lessons that mention the code as a badge or in code font. */
const lessonsWith = (code: string) =>
  TRACKS.flatMap((track) =>
    getPublishedLessons(track.slug)
      .filter((l) => l.content.includes(`>${code}</Tcode>`) || l.content.includes(`\`${code}\``))
      .map((l) => ({ href: `/guides/${track.slug}/${l.slug}`, title: l.frontmatter.title, track: track.title }))
  );

export default async function TcodePage({ params }: Params) {
  const t = getTcode((await params).code);
  if (!t) notFound();
  const path = `/reference/tcodes/${tcodeSlug(t.code)}`;
  const same = TCODES.filter((x) => x.area === t.area);
  const at = same.indexOf(t);
  const next = same[(at + 1) % same.length];
  const lessons = lessonsWith(t.code).slice(0, 5);
  const rows = [
    ["What it does", t.what],
    ["When you need it", t.when],
    ["In S/4HANA Cloud, or for new work", t.now],
  ];
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Reference", path: "/reference" },
            { name: "Transaction codes", path: "/reference/tcodes" },
            { name: t.code, path },
          ]),
          { "@type": "DefinedTerm", name: t.code, alternateName: t.name, description: t.what, url: absoluteUrl(path), inDefinedTermSet: absoluteUrl("/reference/tcodes") },
        ]}
      />
      <Section
        h1
        id="tcode"
        title={t.code}
        intro={t.name}
        eyebrow={
          <>
            <Link href="/reference/tcodes" className="transition-colors hover:text-foreground">Transaction codes</Link>{" "}
            · {t.area}
          </>
        }
      >
        <dl className="max-w-4xl divide-y divide-border border-y border-border">
          {rows.map(([k, v]) => (
            <div key={k} className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="pt-0.5 text-[15px] font-medium">{k}</dt>
              <dd className="text-[15.5px] leading-relaxed">
                <Inline>{v}</Inline>
              </dd>
            </div>
          ))}
          {t.related.length > 0 && (
            <div className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="pt-0.5 text-[15px] font-medium">Used together with</dt>
              <dd className="flex flex-wrap gap-2">
                {t.related.map((r) => (
                  <Link key={r} href={`/reference/tcodes/${tcodeSlug(r)}`} className="rounded bg-surface px-2 py-1 text-[14px] font-medium text-foreground hover:border-foreground/30">
                    {r}
                  </Link>
                ))}
              </dd>
            </div>
          )}
          {lessons.length > 0 && (
            <div className="grid gap-x-8 gap-y-1 py-5 md:grid-cols-[13rem_minmax(0,1fr)]">
              <dt className="pt-0.5 text-[15px] font-medium">In our lessons</dt>
              <dd>
                <ul className="space-y-1.5">
                  {lessons.map((l) => (
                    <li key={l.href} className="text-[14.5px]">
                      <Link href={l.href} className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                        {l.title}
                      </Link>{" "}
                      <span className="text-dim">{l.track}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>
        <p className="mt-6 max-w-3xl text-[14px] text-dim">
          Tip: <Inline>{`\`/n${t.code}\` opens it in the same window, \`/o${t.code}\` in a new one.`}</Inline>
        </p>
        <p className="mt-8">
          <Link href={`/reference/tcodes/${tcodeSlug(next.code)}`} className={quietButton}>
            Next in {t.area}: {next.code} →
          </Link>
        </p>
      </Section>
    </main>
  );
}
