import type { Metadata } from "next";
import Image from "next/image";
import { CONTACT, SAP_CERTS, SOCIALS } from "@/lib/site";
import SocialIcon from "../components/SocialIcon";
import ProfileCardClient from "./ProfileCardClient";
import LocalTime from "./LocalTime";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ariff Azman, an SAP integration and AI consultant in Petaling Jaya, Malaysia. Open to freelance work, contracts and tutoring.",
  alternates: { canonical: "/about" },
};

const OFFERS = [
  {
    title: "SAP integration",
    text: "CPI and Integration Suite iFlows, PI/PO interfaces and IDocs, API Management and Event Mesh.",
  },
  {
    title: "SAP development",
    text: "ABAP from classic reports to RAP and CDS, CAP services on BTP, and Fiori/UI5 apps.",
  },
  {
    title: "SAP Business AI",
    text: "AI Core, AI Launchpad and Joule, plus CAP apps that put document extraction and LLMs to work.",
  },
  {
    title: "Tutoring and mentoring",
    text: "One-to-one sessions if you are new to SAP, or moving from classic ABAP to ABAP Cloud and BTP.",
  },
];

const OPEN_TO = ["Freelance projects", "Contract work", "Tutoring", "A chat about SAP"];

const LANGUAGES = [
  { name: "English", level: "Fluent" },
  { name: "Malay", level: "Native" },
  { name: "German", level: "Learning" },
];

const card = "rounded-xl border border-border bg-card p-6";
const pill =
  "inline-flex h-11 items-center justify-center rounded-full px-5 font-mono text-[13.5px] transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export default function AboutPage() {
  return (
    <main className="overflow-x-clip px-5 pt-28 md:px-8 md:pt-36">
      <div className="mx-auto max-w-300">
        {/* ── Intro ── */}
        <section className="grid items-start gap-14 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="label mb-5 text-dim">About</p>
            <h1 className="mb-8 text-[clamp(36px,5vw,60px)] leading-[1.04] font-extrabold tracking-[-0.04em]">
              Hi, I&apos;m Ariff.
              <br />
              <span className="text-muted-foreground">Most people call me Mars.</span>
            </h1>

            <div className="max-w-2xl space-y-5 text-[17.5px] leading-[1.75] text-prose">
              <p>
                I studied mathematics at UTM and spent a lot of university in maths competitions, the Simon Marais
                among them. What I loved was the moment a problem that looked impossible turned simple, once you found
                the right way to look at it.
              </p>
              <p>
                After that I mostly wanted to build things. I did hackathons, worked at two startups, and ran a small
                web studio called Createne, making sites for clients. That taught me that code is only half the job.
                The other half is understanding the business it runs.
              </p>
              <p>
                SAP is where those two halves meet, so that&apos;s where I ended up. I started as a technical consultant
                at a Big Four firm on an S/4HANA Private Cloud implementation: ABAP, Fiori and a lot of reading other
                people&apos;s code. Today I&apos;m at <span className="text-foreground">VISEO</span> as a BTP
                Integration Suite consultant. Most days that means CPI iFlows, PI/PO interfaces, APIs and events, plus
                CAP apps and SAP Business AI on BTP.
              </p>
              <p>
                When I started, nobody handed me a map. I learned SAP from scattered docs, forum threads and colleagues
                who were too busy to explain. Full Stack SAP is the map I wish I&apos;d had, written one lesson at a
                time.
              </p>
              <p>
                I live in Petaling Jaya, just outside Kuala Lumpur. Away from the screen I go fishing, hunt for good
                food around KL, and I&apos;m slowly getting through German.
              </p>
            </div>

            <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
              <div>
                <dt className="label mb-1 text-dim">Based in</dt>
                <dd className="text-[14.5px]">Petaling Jaya, MY</dd>
                <dd className="text-[13px] text-muted-foreground">
                  <LocalTime /> · UTC+8
                </dd>
              </div>
              <div>
                <dt className="label mb-1 text-dim">Languages</dt>
                {LANGUAGES.map((l) => (
                  <dd key={l.name} className="text-[14.5px]">
                    {l.name} <span className="text-[13px] text-muted-foreground">{l.level.toLowerCase()}</span>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="label mb-1 text-dim">Studied</dt>
                <dd className="text-[14.5px]">BSc Mathematics</dd>
                <dd className="text-[13px] text-muted-foreground">UTM</dd>
              </div>
              <div>
                <dt className="label mb-1 text-dim">Day job</dt>
                <dd className="text-[14.5px]">Integration Suite</dd>
                <dd className="text-[13px] text-muted-foreground">VISEO</dd>
              </div>
            </dl>
          </div>

          <div className="order-first flex flex-col items-center lg:order-none lg:sticky lg:top-28">
            <ProfileCardClient />
            <p className="label mt-4 text-center text-[10px] text-dim [@media(hover:none)]:hidden">Move your cursor over the card</p>
          </div>
        </section>

        {/* ── Certifications ── */}
        <section className="mt-20">
          <p className="label mb-5 text-dim">SAP certified</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {SAP_CERTS.map((c) => (
              <li key={c.name}>
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={`SAP certification badge: ${c.name}`}
                    width={340}
                    height={340}
                    className="aspect-square w-full rounded-xl border border-border object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full flex-col justify-between rounded-xl border border-dashed border-border bg-card p-4">
                    <p className="text-[13.5px] leading-snug font-semibold">{c.name}</p>
                    <p className="label text-[9.5px] text-dim">Badge coming soon</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-dim">Also: AWS Solutions Architect – Associate, Microsoft Power BI.</p>
        </section>

        {/* ── What I can help with ── */}
        <section className="mt-24">
          <p className="label mb-4 text-dim">What I can help with</p>
          <h2 className="mb-10 max-w-2xl text-[clamp(26px,3.2vw,40px)] leading-[1.1] font-bold">
            The technical side of SAP, end to end.
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {OFFERS.map((o, i) => (
              <li key={o.title} className={card}>
                <p className="label mb-3 text-brand">{String(i + 1).padStart(2, "0")}</p>
                <p className="mb-2 font-mono text-[16px] font-bold">{o.title}</p>
                <p className="text-[15px] leading-relaxed text-muted-foreground">{o.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[15px] text-muted-foreground">
            Need a website or an AI build outside SAP? That goes through my studio,{" "}
            <a
              href="https://createne.studio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
            >
              createne.studio
            </a>
            .
          </p>
        </section>

        {/* ── Contact ── */}
        <section className="mt-24 rounded-2xl border border-border bg-card p-8 md:p-12">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <p className="label mb-4 text-brand">Work with me</p>
              <h2 className="mb-5 text-[clamp(26px,3.2vw,40px)] leading-[1.1] font-bold">Got something in mind?</h2>
              <p className="mb-6 max-w-lg text-[16px] leading-relaxed text-muted-foreground">
                A project that needs an integration built, a team that needs someone who speaks both ABAP and BTP, or
                you just want to learn SAP properly. Tell me what you&apos;re working on.
              </p>
              <ul className="mb-8 flex flex-wrap gap-2">
                {OPEN_TO.map((o) => (
                  <li
                    key={o}
                    className="rounded-full border border-border px-3 py-1 font-mono text-[12.5px] text-muted-foreground"
                  >
                    {o}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-3">
                <a
                  href={CONTACT.cal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${pill} bg-foreground text-background hover:opacity-85`}
                >
                  Book a call on cal.com
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className={`${pill} border border-border text-foreground hover:border-foreground/40`}
                >
                  {CONTACT.email}
                </a>
              </div>
            </div>

            <div className="lg:border-l lg:border-border lg:pl-10">
              <p className="label mb-4 text-dim">Elsewhere</p>
              <ul className="divide-y divide-border">
                {SOCIALS.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between py-3 font-mono text-[14.5px] transition-colors hover:text-brand"
                    >
                      <span className="flex items-center gap-3">
                        <SocialIcon label={s.label} />
                        {s.label}
                      </span>
                      <span className="text-dim">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[14.5px] leading-relaxed text-muted-foreground">
                Want the non-SAP side of me, like side projects, games and whatever I&apos;m listening to? That lives
                on{" "}
                <a
                  href={CONTACT.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
                >
                  aryff.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
