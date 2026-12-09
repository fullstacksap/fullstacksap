import type { Metadata } from "next";
import Section from "../components/Section";

const mono = "font-mono uppercase tracking-[0.14em]";

export const metadata: Metadata = {
  title: "About",
  description: "Who writes Full Stack SAP, and why.",
  alternates: { canonical: "/about" },
};

const CERTS = [
  "Solution Architect – SAP Business AI Platform",
  "SAP Business AI Platform Administrator",
  "Integration Developer (Integration Suite)",
  "CAP Backend Developer",
  "ABAP Cloud Backend Developer",
  "Implementation Consultant – S/4HANA Cloud Public Edition, Management Accounting",
];

const LINKS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/aryff" },
  { label: "GitHub", href: "https://github.com/rffgrayson" },
];

export default function AboutPage() {
  return (
    <main className="pt-16">
      <Section id="about" eyebrow="About" title="Hi, I'm Ariff.">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
          <div className="max-w-2xl space-y-5 text-[17px] leading-relaxed">
            <p>
              I&apos;m an SAP integration and AI consultant in Kuala Lumpur. My work spans ABAP, CAP,
              CPI, PI/PO, BTP and Fiori, and I came into SAP from a maths degree, not an SAP course.
            </p>
            <p>
              When I started, I couldn&apos;t find one place that explained how the pieces fit
              together. Full Stack SAP is the guide I wanted then: start from the basics, go one topic at a
              time, and say plainly what is tested and what is only notes.
            </p>
            <p>Examples here come from real project work, with no client names and no internal code.</p>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className={`mb-3 text-[11px] font-normal text-brand ${mono}`}>SAP certifications</h2>
              <ul className="space-y-2 border-l border-border pl-4 text-[15px] text-muted-foreground">
                {CERTS.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className={`mb-3 text-[11px] font-normal text-brand ${mono}`}>Elsewhere</h2>
              <ul className="flex gap-6">
                {LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-brand">
                      {l.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
