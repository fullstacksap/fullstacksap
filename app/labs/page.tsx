import type { Metadata } from "next";
import Section from "../components/Section";
import ProcessFigure from "../components/ProcessFigure";
import Upcoming from "../components/Upcoming";

export const metadata: Metadata = {
  title: "Labs",
  description:
    "Interactive SAP process figures: run a process, break one part, and see what you would check.",
  alternates: { canonical: "/labs" },
};

const NEXT_LABS = [
  { title: "Sales order to invoice", text: "Order to Cash in S/4HANA, and where a billing block stops it." },
  { title: "CPI message that never arrives", text: "An iFlow fails quietly. Find which step swallowed it." },
];

export default function LabsPage() {
  return (
    <main className="pt-16">
      <Section
        id="labs"
        eyebrow="Labs"
        title="Break it on purpose."
        intro="Run a process, break one part, and see what you would check. Simplified for learning: scripted, not a live SAP system."
      >
        <ProcessFigure />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {NEXT_LABS.map((l) => (
            <li key={l.title}>
              <Upcoming>
                <div className="border border-border bg-card/40 p-5 pr-32">
                  <p className="mb-1 text-lg font-semibold">{l.title}</p>
                  <p className="text-muted-foreground">{l.text}</p>
                </div>
              </Upcoming>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
