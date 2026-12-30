import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Braces, Mail, TableProperties } from "lucide-react";
import Spotlight from "../components/Spotlight";
import Section from "../components/Section";
import FlapBoard from "../components/FlapBoard";
import { boardRows } from "../components/home/Bench";
import Inline from "../components/Inline";
import { IDOC_STATUS, SNIPPETS, TCODES, TERMS } from "@/lib/reference";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "SAP reference: tcodes, glossary, ABAP syntax, IDoc status",
  description: "The things you look up again and again in an SAP project, in plain English: transaction codes, terms, old and new ABAP, and IDoc status codes.",
  path: "/reference",
  ownImage: true,
});

const pick = <T,>(list: T[], test: (x: T) => boolean) => list.filter(test);

export default function ReferencePage() {
  const cards = [
    {
      href: "/reference/tcodes",
      tone: "blue",
      icon: TableProperties,
      title: "Transaction codes",
      count: `${TCODES.length} codes`,
      rows: pick(TCODES, (t) => ["SE16H", "SM37", "ST22", "SU53", "BD87"].includes(t.code)).map((t) => [t.code, t.name]),
    },
    {
      href: "/reference/glossary",
      tone: "teal",
      icon: BookOpen,
      title: "Glossary",
      count: `${TERMS.length} words`,
      rows: pick(TERMS, (t) => ["Plant", "BAdI", "Clean core", "Entitlement", "Grounding"].includes(t.term)).map((t) => [t.term, t.is]),
    },
    {
      href: "/reference/abap-cheat-sheet",
      tone: "violet",
      icon: Braces,
      title: "ABAP cheat sheet",
      count: `${SNIPPETS.length} examples that run`,
      rows: SNIPPETS.filter((_, i) => i % 5 === 0).map((s) => [s.group, s.title]),
    },
    {
      href: "/reference/idoc-status",
      tone: "cyan",
      icon: Mail,
      title: "IDoc status codes",
      count: `${IDOC_STATUS.length} codes`,
      rows: pick(IDOC_STATUS, (s) => ["03", "30", "51", "53", "56"].includes(s.status)).map((s) => [s.status, s.text]),
    },
  ];
  return (
    <main>
      <Section h1 id="reference" title="Look it up." intro="You don't have to learn these. You have to find them quickly, and that's what this part is for.">
        <div className="panel mb-4 p-5 md:p-10">
          <div className="mx-auto max-w-3xl">
            <FlapBoard rows={boardRows()} />
          </div>
        </div>
        <Spotlight className="grid gap-4 md:grid-cols-2">
          {cards.map((c) => (
            <Link key={c.href} href={c.href} data-tone={c.tone} className="panel lit group block focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
              <span className="panel-head">
                <c.icon aria-hidden className="size-4 text-tone" />
                <h2 className="font-medium">{c.title}</h2>
                <span className="ml-auto flex items-center gap-2 text-[13px] text-dim transition-colors group-hover:text-foreground">
                  {c.count}
                  <ArrowRight aria-hidden className="size-3.5 transition-transform duration-(--dur-fast) group-hover:translate-x-0.5" />
                </span>
              </span>
              <dl className="divide-y divide-border">
                {c.rows.slice(0, 5).map(([k, v]) => (
                  <div key={k + v} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 px-4 py-2.5 text-[14px]">
                    <dt className="truncate font-mono text-[13.5px] font-medium text-tone">{k}</dt>
                    <dd className="truncate text-muted-foreground [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
                      <Inline>{v}</Inline>
                    </dd>
                  </div>
                ))}
              </dl>
            </Link>
          ))}
        </Spotlight>
      </Section>
    </main>
  );
}
