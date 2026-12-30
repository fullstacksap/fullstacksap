import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/app/components/JsonLd";
import Section from "@/app/components/Section";
import Inline from "@/app/components/Inline";
import { IDOC_STATUS, type IdocStatus } from "@/lib/reference";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "IDoc status codes: what they mean and what to do",
  description: "03, 51, 53, 56, 64: every IDoc status you meet in WE02, for inbound and outbound, with the usual reason and the next step.",
  path: "/reference/idoc-status",
});

const TONE: Record<IdocStatus["kind"], string> = { ok: "text-live", bad: "text-destructive", warn: "text-warn", wait: "text-warn", info: "text-muted-foreground", created: "text-muted-foreground" };

export default function IdocStatusPage() {
  return (
    <main>
      <JsonLd
        data={breadcrumbs([
          { name: "Reference", path: "/reference" },
          { name: "IDoc status codes", path: "/reference/idoc-status" },
        ])}
      />
      <Section
        h1
        id="idoc-status"
        eyebrow={
          <>
            <Link href="/reference" className="transition-colors hover:text-foreground">Reference</Link>{" "}
            · IDoc status codes
          </>
        }
        title="What does status 51 mean?"
        intro={
          <>
            Below 50, the IDoc is going out. From 50 on, it&apos;s coming in. Look in{" "}
            <Link href="/reference/tcodes/we02" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
              WE02
            </Link>
            , and process it again in{" "}
            <Link href="/reference/tcodes/bd87" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
              BD87
            </Link>
            .
          </>
        }
      >
        {(["in", "out"] as const).map((direction) => (
          <section key={direction} className="mb-12">
            <h3 className="mb-3 text-[16.5px] font-medium">{direction === "in" ? "Coming in" : "Going out"}</h3>
            <ul className="divide-y divide-border border-y border-border">
              {IDOC_STATUS.filter((s) => s.direction === direction).map((s) => (
                <li key={s.status} id={`s${s.status}`} className="grid grid-cols-[3.5rem_minmax(0,1fr)] gap-x-4 py-4 scroll-mt-24 md:grid-cols-[5rem_minmax(0,2fr)_minmax(0,3fr)]">
                  <span className={`text-[23.5px] leading-tight font-medium ${TONE[s.kind]}`}>{s.status}</span>
                  <span className="text-[14.5px] leading-relaxed font-medium">{s.text}</span>
                  <span className="text-[14px] leading-relaxed text-muted-foreground max-md:col-start-2">
                    <Inline>{s.todo}</Inline>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="text-[14px] text-dim">
          New to IDocs? Start with the lesson{" "}
          <Link href="/guides/pi-po/idocs" className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
            about IDocs
          </Link>
          .
        </p>
      </Section>
    </main>
  );
}
