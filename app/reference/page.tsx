import type { Metadata } from "next";
import Link from "next/link";
import Section from "../components/Section";
import Inline from "../components/Inline";
import Panel from "../components/home/Panel";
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
      title: "Transaction codes",
      count: `${TCODES.length} codes`,
      rows: pick(TCODES, (t) => ["SE16H", "SM37", "ST22", "SU53", "BD87"].includes(t.code)).map((t) => [t.code, t.name]),
    },
    {
      href: "/reference/glossary",
      title: "Glossary",
      count: `${TERMS.length} words`,
      rows: pick(TERMS, (t) => ["Plant", "BAdI", "Clean core", "Entitlement", "Grounding"].includes(t.term)).map((t) => [t.term, t.is]),
    },
    {
      href: "/reference/abap-cheat-sheet",
      title: "ABAP cheat sheet",
      count: `${SNIPPETS.length} examples that run`,
      rows: SNIPPETS.filter((_, i) => i % 5 === 0).map((s) => [s.group, s.title]),
    },
    {
      href: "/reference/idoc-status",
      title: "IDoc status codes",
      count: `${IDOC_STATUS.length} codes`,
      rows: pick(IDOC_STATUS, (s) => ["03", "30", "51", "53", "56"].includes(s.status)).map((s) => [s.status, s.text]),
    },
  ];
  return (
    <main className="pt-24">
      <Section h1 id="reference" eyebrow="Reference" title="Look it up." intro="You don't have to learn these. You have to find them quickly, and that's what this part is for.">
        <ul className="grid gap-4 md:grid-cols-2">
          {cards.map((c) => (
            <li key={c.href}>
              <Link href={c.href} className="block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
                <Panel caption={c.title} meta={c.count}>
                  <ul className="divide-y divide-border">
                    {c.rows.slice(0, 5).map(([k, v]) => (
                      <li key={k + v} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-3 px-4 py-2.5">
                        <span className="font-mono text-[13.5px] font-bold text-brand">{k}</span>
                        <span className="truncate text-[14px] text-muted-foreground">
                          <Inline>{v}</Inline>
                        </span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
