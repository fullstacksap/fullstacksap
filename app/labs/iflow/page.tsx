import type { Metadata } from "next";
import Link from "next/link";
import Section from "../../components/Section";
import IflowLab from "../../components/labs/IflowLab";
import { LINE } from "../../components/labs/iflowLine.mjs";
import type { Line } from "../../components/labs/IflowLine";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lab: break an iFlow",
  description:
    "Three orders travel through an integration flow like parcels on a belt. Break a station, compare what monitoring says with what arrived, and learn what you'd check.",
  path: "/labs/iflow",
});

const mono = "font-mono uppercase tracking-[0.14em]";
const link = "text-brand underline-offset-4 hover:underline";

export default function IflowLabPage() {
  return (
    <main className="pt-24">
      <Section h1
        id="lab"
        eyebrow="Lab 02 · goes with Integration Suite · runs in your browser"
        title="Break an iFlow."
        intro={
          <>
            &quot;The orders didn&apos;t arrive&quot; can mean many things, and sometimes nothing is red.
            Below, three orders ride through an iFlow like parcels on a belt. Break a station and compare what the
            monitoring says with what arrived. Then try <em>Mystery fault</em>.
          </>
        }
        action={
          <Link href="/labs" className={`text-[11px] text-brand hover:underline ${mono}`}>
            ← All labs
          </Link>
        }
      >
        <IflowLab line={LINE as Line} />
        <p className="mt-10 max-w-2xl text-[14px] leading-relaxed text-dim">
          This is a model, not a live system. The symptoms are described, not quoted, because exact messages change
          between releases. The lessons behind it are{" "}
          <Link href="/guides/integration-suite/iflow-anatomy" className={link}>
            Inside an iFlow
          </Link>{" "}
          and{" "}
          <Link href="/guides/integration-suite/error-handling" className={link}>
            When the other side says no
          </Link>
          .
        </p>
      </Section>
    </main>
  );
}
