import type { Metadata } from "next";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import DataTables from "@/app/components/practice/DataTables";
import Playground from "@/app/components/practice/Playground";
import { absoluteUrl, breadcrumbs, ORGANIZATION, pageMetadata } from "@/lib/seo";

const description = "Write and run ABAP online, without an SAP system. Reports, classes, internal tables and ABAP SQL on practice tables. Free, with no sign-up.";
export const metadata: Metadata = pageMetadata({ title: "ABAP playground: run ABAP online", description, path: "/practice/playground" });

export default function PlaygroundPage() {
  return (
    <main className="pt-20">
      <JsonLd
        data={[
          breadcrumbs([
            { name: "Practice", path: "/practice" },
            { name: "Playground", path: "/practice/playground" },
          ]),
          {
            "@type": "WebApplication",
            name: "ABAP playground",
            url: absoluteUrl("/practice/playground"),
            description,
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            provider: ORGANIZATION,
          },
        ]}
      />
      <Section
        h1
        id="playground"
        wears="practice"
        eyebrow="Playground"
        title="An empty ABAP editor."
        intro="Try a statement before you use it at work, or send a colleague a link to a snippet that runs. Reports, classes, internal tables and ABAP SQL all work."
      >
        <Playground data={<DataTables as="tables" />} />
        <div className="mt-10 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          <h2 className="mb-2 font-heading tracking-[-0.015em] text-[18.5px] font-bold text-foreground">What doesn&apos;t work here</h2>
          <p>
            Anything that needs a real SAP system: function modules and classes that SAP delivers, dynpros and ALV, authority checks, RFC. CDS view
            entities and RAP don&apos;t run either. The code is translated to JavaScript, so use a real system before you trust a time measurement.
          </p>
        </div>
      </Section>
    </main>
  );
}
