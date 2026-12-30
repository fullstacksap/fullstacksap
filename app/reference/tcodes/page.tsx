import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import FilterList from "@/app/components/reference/FilterList";
import { TCODES, tcodeSlug } from "@/lib/reference";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `SAP transaction codes: the ${TCODES.length} worth knowing`,
  description: "What each SAP tcode is for, when a developer or consultant needs it, what it's related to, and what replaces it in S/4HANA Cloud.",
  path: "/reference/tcodes",
});

export default function TcodesPage() {
  return (
    <main>
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Reference", path: "/reference" },
            { name: "Transaction codes", path: "/reference/tcodes" },
          ]),
          { "@type": "ItemList", name: "SAP transaction codes", itemListElement: TCODES.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: `${t.code}: ${t.name}`, url: absoluteUrl(`/reference/tcodes/${tcodeSlug(t.code)}`) })) },
        ]}
      />
      <Section
        h1
        id="tcodes"
        eyebrow={
          <>
            <Link href="/reference" className="transition-colors hover:text-foreground">Reference</Link>{" "}
            · {TCODES.length} transaction codes
          </>
        }
        title="The tcodes worth knowing."
        intro="SAP has more than a hundred thousand. A project needs about this many. Search for the code, or for what you want to do."
      >
        <FilterList
          placeholder="SM37, or “job”, or “who locked”"
          className="border-border"
          items={TCODES.map((t) => ({
            key: tcodeSlug(t.code),
            group: t.area,
            text: `${t.code} ${t.name} ${t.what} ${t.when} ${t.now}`,
            node: (
              <Link href={`/reference/tcodes/${tcodeSlug(t.code)}`} className="row gap-x-6 gap-y-0.5 px-3 py-2.5 md:grid-cols-[9rem_16rem_minmax(0,1fr)] md:px-4" data-row>
                <span className="font-mono text-[13.5px] break-all">{t.code}</span>
                <span className="text-[14.5px]">{t.name}</span>
                <span className="text-[14.5px] text-pretty text-muted-foreground">{t.what}</span>
              </Link>
            ),
          }))}
        />
      </Section>
    </main>
  );
}
