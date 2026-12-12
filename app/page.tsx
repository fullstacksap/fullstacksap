import type { Metadata } from "next";
import Section from "./components/Section";
import Upcoming from "./components/Upcoming";
import Feature from "./components/home/Feature";
import Panel from "./components/home/Panel";
import BtpLabPreview from "./components/home/BtpLabPreview";
import Faq from "./components/home/Faq";
import Hero from "./components/home/Hero";
import CaseFile from "./components/home/CaseFile";
import WhyNow from "./components/home/WhyNow";
import JsonLd from "./components/JsonLd";
import { ORGANIZATION, SITE_DESCRIPTION, pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "fullstackSAP — learn SAP development for free, step by step",
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <main>
      <JsonLd
        data={[
          ORGANIZATION,
          {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            name: SITE_NAME,
            url: SITE_URL,
            description: SITE_DESCRIPTION,
            inLanguage: "en",
            publisher: { "@id": ORGANIZATION["@id"] },
          },
        ]}
      />
      <Hero />

      <Section
        id="case"
        eyebrow="One company, every path"
        title="Every lesson builds part of HomeCrew."
        intro="HomeCrew is fictional: air-con, plumbing and cleaning across Malaysia and Singapore, big enough to run SAP. Each path fixes one of its problems, so what you learn in one path shows up in the next."
      >
        <CaseFile />
      </Section>

      <Section
        id="why-now"
        eyebrow="Why these paths, now"
        title="Four dates behind these paths."
        intro="What changed, what it means for the work, and the path that covers it."
      >
        <WhyNow />
      </Section>

      <section className="px-5 md:px-8">
        <div className="reveal mx-auto max-w-300">
          <Feature
            name="Labs"
            title="Break BTP on purpose."
            body="The first lab is a working model of a BTP landscape: global account, subaccount, destinations and the S/4HANA behind them. Remove one piece and see exactly what stops working, and why."
            href="/labs"
            cta="see labs"
            preview={
              <Upcoming label="First lab · upcoming">
                <Panel caption="fullstacksap.com/labs/btp-landscape">
                  <BtpLabPreview />
                </Panel>
              </Upcoming>
            }
          />
        </div>
      </section>

      <Section id="faq" eyebrow="Questions" title="Before you start.">
        <Faq />
      </Section>
    </main>
  );
}
