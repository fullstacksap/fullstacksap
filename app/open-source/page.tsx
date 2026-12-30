import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../components/JsonLd";
import Section from "../components/Section";
import FilterList from "../components/reference/FilterList";
import Md from "../components/mdx/Md";
import projects from "@/content/open-source.json";
import { pageMetadata } from "@/lib/seo";
import { readable } from "@/lib/now";
import { REPO } from "@/lib/site";

type Project = { group: string; name: string; url: string; by: string; licence: string; changed: string; what: string; use: string; try?: string };
const PROJECTS = projects as Project[];
const CHECKED = "2026-12-29";

export const metadata: Metadata = pageMetadata({
  title: `Open-source tools for SAP developers: ${PROJECTS.length} worth using`,
  description: "abapGit, abaplint, CAP plugins, UI5 tools, MCP servers, Terraform for BTP and more: what each one is for, its licence, and a command to try it.",
  path: "/open-source",
  ownImage: true,
});

export default function OpenSourcePage() {
  return (
    <main>
      <JsonLd
        data={{
          "@type": "ItemList",
          name: "Open-source tools for SAP developers",
          itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: p.url })),
        }}
      />
      <Section
        h1
        id="open-source"
        eyebrow={`${PROJECTS.length} open-source projects`}
        title="Somebody has built that already."
        intro="Tools by SAP and by the community that make SAP work faster or possible at home. We looked at every repository: it exists, it has a licence, and somebody still works on it."
      >
        <FilterList
          headings
          placeholder="Excel, or “JSON”, or “test”"
          className="grid gap-5 md:grid-cols-2"
          items={PROJECTS.map((p) => ({
            key: p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            group: p.group,
            text: `${p.name} ${p.what} ${p.use} ${p.by} ${p.try ?? ""}`,
            node: (
              <article className="flex h-full flex-col rounded-[14px] bg-surface p-6">
                <h4 className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 text-[15px]">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
                    {p.name}
                  </a>
                  <span className="text-[13px] font-normal text-dim">by {p.by}</span>
                </h4>
                <div className="practice-text">
                  <Md>{p.what}</Md>
                  <Md>{`**When:** ${p.use}`}</Md>
                </div>
                {p.try && <pre className="mt-3 overflow-x-auto rounded-[8px] bg-card px-3 py-2 font-mono text-[13px] text-prose">{p.try}</pre>}
                <p className="mt-auto pt-4 text-[14px] text-dim">
                  {p.licence} · last change {readable(p.changed, true)}
                </p>
              </article>
            ),
          }))}
        />
        <div className="mt-24 max-w-2xl text-[14.5px] leading-relaxed text-muted-foreground">
          <h2 className="mb-2 text-[15px] text-foreground">Before you use one at work</h2>
          <ol className="blog-ol">
            <li>Read the licence. MIT and Apache 2.0 are fine for most companies. Ask when it&apos;s something else.</li>
            <li>Look at the open issues and the last release. One person&apos;s hobby is a risk you should know about.</li>
            <li>Pin the version, and update on purpose.</li>
          </ol>
          <h2 className="mt-8 mb-2 text-[15px] text-foreground">Give something back</h2>
          <p>
            A good bug report is a contribution. So is a sentence in the documentation. Start with a project you use every week. This site takes
            contributions too: read{" "}
            <a href={REPO.contributing} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
              how to contribute
            </a>
            , or add a tool to{" "}
            <a href={`${REPO.home}/blob/main/content/open-source.json`} target="_blank" rel="noopener noreferrer" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
              this list
            </a>
            . New to all of this? The path{" "}
            <Link href="/guides/beyond-sap" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
              Beyond SAP
            </Link>{" "}
            shows some of these tools at work.
          </p>
          <p className="mt-6 text-[13px] text-dim">Licences and dates were read from the repositories on {readable(CHECKED)}.</p>
        </div>
      </Section>
    </main>
  );
}
