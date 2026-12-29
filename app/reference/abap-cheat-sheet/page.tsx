import type { Metadata } from "next";
import { highlight } from "@/lib/highlight";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import Inline from "@/app/components/Inline";
import { quietButton } from "@/app/components/practice/bits";
import { playgroundLink, runnable, SNIPPETS } from "@/lib/reference";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "ABAP cheat sheet: old and new syntax side by side",
  description: `${SNIPPETS.length} things you do every day in ABAP, in the old syntax you find and the new one you should write. Each example runs in your browser.`,
  path: "/reference/abap-cheat-sheet",
});

async function Code({ text }: { text: string }) {
  const html = await highlight(text, "abap");
  return (
    <div role="region" aria-label="ABAP code" tabIndex={0} className="shiki-block overflow-x-auto px-5 pt-2 pb-5 font-mono text-[14px] leading-[1.7]" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

export default function CheatSheetPage() {
  const groups = [...new Set(SNIPPETS.map((s) => s.group))];
  return (
    <main className="pt-20">
      <JsonLd
        data={breadcrumbs([
          { name: "Reference", path: "/reference" },
          { name: "ABAP cheat sheet", path: "/reference/abap-cheat-sheet" },
        ])}
      />
      <Section
        h1
        id="cheat-sheet"
        wears="reference"
        eyebrow={
          <>
            <Link href="/reference" className="text-brand hover:underline">
              Reference
            </Link>{" "}
            · ABAP cheat sheet
          </>
        }
        title="Old ABAP, new ABAP."
        intro="You'll read the left side for years, because it's in every system. Write the right side. Press Run to try it."
      >
        <nav aria-label="Groups" className="mb-10 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g} href={`#${g.toLowerCase()}`} className="rounded-full border border-border px-3 py-1 text-[14px] text-muted-foreground hover:text-foreground">
              {g}
            </a>
          ))}
        </nav>
        {groups.map((g) => (
          <section key={g} id={g.toLowerCase()} className="mb-14 scroll-mt-24">
            <h3 className="mb-5 font-heading tracking-[-0.015em] text-[30px] font-extrabold">{g}</h3>
            <div className="space-y-6">
              {SNIPPETS.filter((s) => s.group === g).map((s) => (
                <article key={s.title} className="overflow-hidden rounded-[22px] border border-border bg-card">
                  <header className="flex items-center justify-between gap-3 border-b border-border py-3 pr-3 pl-5">
                    <h4 className="font-heading tracking-[-0.015em] text-[20px] font-bold">{s.title}</h4>
                    {/* A plain link: the playground reads the program from the address when it opens. */}
                    <a href={playgroundLink(runnable(s))} className={quietButton}>
                      Run it
                    </a>
                  </header>
                  <div className="grid md:grid-cols-2">
                    <div className="min-w-0 border-border max-md:border-b md:border-r">
                      <p className="px-5 pt-3 text-[15px] font-semibold text-dim">Old</p>
                      <Code text={s.old} />
                    </div>
                    <div className="min-w-0">
                      <p className="px-5 pt-3 text-[15px] font-semibold text-live">New</p>
                      <Code text={s.new} />
                    </div>
                  </div>
                  <p className="border-t border-border px-5 py-3.5 text-[15.5px] leading-relaxed text-muted-foreground">
                    <Inline>{s.note}</Inline>
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </Section>
    </main>
  );
}
