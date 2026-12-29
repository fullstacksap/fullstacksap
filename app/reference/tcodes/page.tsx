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
    <main className="pt-20">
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
        wears="reference"
        eyebrow={
          <>
            <Link href="/reference" className="text-brand hover:underline">
              Reference
            </Link>{" "}
            · {TCODES.length} transaction codes
          </>
        }
        title="The tcodes worth knowing."
        intro="SAP has more than a hundred thousand. A project needs about this many. Search for the code, or for what you want to do."
      >
        <FilterList
          placeholder="SM37, or “job”, or “who locked”"
          className="divide-y divide-border border-b border-border first-of-type:border-t"
          items={TCODES.map((t) => ({
            key: tcodeSlug(t.code),
            group: t.area,
            text: `${t.code} ${t.name} ${t.what} ${t.when} ${t.now}`,
            node: (
              <Link href={`/reference/tcodes/${tcodeSlug(t.code)}`} className="group grid gap-x-6 gap-y-0.5 py-3 hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none md:grid-cols-[13rem_14rem_minmax(0,1fr)]">
                <span className="font-heading tracking-[-0.015em] text-[16.5px] font-bold break-all text-brand">{t.code}</span>
                <span className="text-[15px] group-hover:text-brand">{t.name}</span>
                <span className="text-[14.5px] text-muted-foreground">{t.what}</span>
              </Link>
            ),
          }))}
        />
      </Section>
    </main>
  );
}
