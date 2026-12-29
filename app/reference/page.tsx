import type { Metadata } from "next";
import Link from "next/link";
import Section from "../components/Section";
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
    <main className="pt-20">
      <Section h1 id="reference" title="Look it up." intro="You don't have to learn these. You have to find them quickly, and that's what this part is for.">
        <ul className="grid gap-4 md:grid-cols-2">
          {cards.map((c, i) => (
            <li key={c.href}>
              <Link href={c.href} className={`tile tone-${["blue", "sun", "mint", "coral"][i]} h-full focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none`}>
                <div className="p-6 md:p-7">
                  <h2 className="text-[clamp(28px,3vw,38px)] leading-none font-extrabold">{c.title}</h2>
                  <p className="mt-2 text-[16px] font-medium">{c.count}</p>
                </div>
                <ul className="mx-3 mt-auto mb-3 rounded-[18px] bg-[#fff8ea] p-2 text-[#0d1637]">
                  {c.rows.slice(0, 5).map(([k, v]) => (
                    <li key={k + v} className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 px-3 py-2 text-[15px] not-last:border-b not-last:border-[#0d1637]/10">
                      <span className="font-semibold">{k}</span>
                      <span className="truncate opacity-80 [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit">
                        <Inline>{v}</Inline>
                      </span>
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
