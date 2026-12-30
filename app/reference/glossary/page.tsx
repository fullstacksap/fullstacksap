import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import Inline from "@/app/components/Inline";
import FilterList from "@/app/components/reference/FilterList";
import { getPublishedLessons } from "@/lib/guides";
import { TERMS, termSlug } from "@/lib/reference";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";
import { TRACKS } from "@/lib/tracks";

export const metadata: Metadata = pageMetadata({
  title: `SAP glossary: ${TERMS.length} words in plain English`,
  description: "Plant, IDoc, BAdI, RAP, BTP, clean core: what the words in an SAP project mean, each in one or two sentences with an example.",
  path: "/reference/glossary",
});

export default function GlossaryPage() {
  const titles = Object.fromEntries(TRACKS.flatMap((t) => getPublishedLessons(t.slug).map((l) => [`${t.slug}/${l.slug}`, l.frontmatter.title])));
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Reference", path: "/reference" },
            { name: "Glossary", path: "/reference/glossary" },
          ]),
          {
            "@type": "DefinedTermSet",
            "@id": absoluteUrl("/reference/glossary"),
            name: "SAP glossary",
            hasDefinedTerm: TERMS.map((t) => ({ "@type": "DefinedTerm", name: t.term, ...(t.aka ? { alternateName: t.aka } : {}), description: t.is.replace(/`/g, ""), url: `${absoluteUrl("/reference/glossary")}#${termSlug(t.term)}` })),
          },
        ]}
      />
      <Section
        h1
        id="glossary"
        eyebrow={
          <>
            <Link href="/reference" className="transition-colors hover:text-foreground">Reference</Link>{" "}
            · {TERMS.length} words
          </>
        }
        title="What are they talking about?"
        intro="The words people use in the first meeting and nobody explains. Each one in plain English, with an example."
      >
        <FilterList
          placeholder="BAdI, or “stock”, or “cloud”"
          headings
          className="divide-y divide-border border-y border-border"
          items={TERMS.map((t) => ({
            key: termSlug(t.term),
            group: t.group,
            text: `${t.term} ${t.aka ?? ""} ${t.is} ${t.example}`,
            node: (
              <div className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-[14rem_minmax(0,1fr)]">
                <h4 className="text-[15.5px] font-medium">
                  <a href={`#${termSlug(t.term)}`} className="underline-offset-4 hover:underline">
                    {t.term}
                  </a>
                  {t.aka && <span className="mt-0.5 block text-[14px] font-normal text-dim">{t.aka}</span>}
                </h4>
                <div className="max-w-2xl text-[14.5px] leading-relaxed">
                  <p>
                    <Inline>{t.is}</Inline>
                  </p>
                  <p className="text-muted-foreground">
                    <Inline>{t.example}</Inline>{" "}
                    {t.lesson && titles[t.lesson] && (
                      <Link href={`/guides/${t.lesson}`} className="text-[14px] whitespace-nowrap text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                        Lesson →
                      </Link>
                    )}
                  </p>
                </div>
              </div>
            ),
          }))}
        />
      </Section>
    </main>
  );
}
