import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { CONTACT, REPO, SOCIALS } from "@/lib/site";
import SocialIcon from "../components/SocialIcon";

export const metadata: Metadata = pageMetadata({
  title: "Team",
  description:
    "The people who build and maintain fullstackSAP.",
  path: "/team",
});

/* Not in the nav: reached from the founder's name on /about, like The Odin
   Project's /team page. Add people to the arrays below as the team grows. */


type Member = {
  name: string;
  photo: string;
  joined: number;
  location: string;
  role: string;
  links: { label: string; href: string }[];
};

const CORE: Member[] = [
  {
    name: "Ariff Azman",
    photo: "/ariff.jpg",
    joined: 2026,
    location: "Malaysia",
    role: "Founder",
    links: SOCIALS,
  },
];

const SECTIONS = [
  { id: "core", title: "Core" },
  { id: "maintainers", title: "Maintainers" },
  { id: "contributors", title: "Contributors" },
];

const h2 = "mb-2 text-[15px]";
const intro = "mb-8 max-w-xl text-[15px] leading-relaxed text-pretty text-muted-foreground";
const link = "text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground";

function MemberCard({ m }: { m: Member }) {
  return (
    <div className="flex h-full flex-col items-center rounded-[16px] bg-surface px-6 py-8 text-center">
      <Image
        src={m.photo}
        alt={m.name}
        width={112}
        height={112}
        className="size-20 rounded-full object-cover"
      />
      <p className="mt-5 text-[15px] font-medium">{m.name}</p>
      <p className="mt-1 text-[14px] text-muted-foreground">
        {m.role} · Joined {m.joined} · {m.location}
      </p>
      <ul className="mt-auto flex gap-4 pt-6">
        {m.links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${m.name} on ${l.label}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <SocialIcon label={l.label} className="size-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function TeamPage() {
  return (
    <main className="pt-28 md:pt-36">
      <div className="shell">
        {/* ── Header ── */}
        <header>
          <h1 className="text-[clamp(29px,3.2vw,40px)] leading-[1.12]">Meet the team</h1>
          <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-muted-foreground">
            fullstackSAP is run by people who want SAP to be easier to learn. Right now that&apos;s a team of one,
            and there&apos;s room for more.
          </p>
          <nav aria-label="Team sections" className="mt-7 flex gap-6">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="text-[14px] text-dim transition-colors hover:text-foreground"
              >
                {s.title}
              </a>
            ))}
          </nav>
        </header>

        {/* ── Core ── */}
        <section id="core" className="scroll-mt-24 pt-20">
          <h2 className={h2}>Core</h2>
          <p className={intro}>
            The core team sets the direction of fullstackSAP: which paths come next, how lessons are written, and
            what gets published.
          </p>
          <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
            {CORE.map((m) => (
              <MemberCard key={m.name} m={m} />
            ))}

            <article className="rounded-[16px] bg-surface p-6 md:p-8">
              <p className="label mb-4 text-dim">About Ariff</p>
              <div className="space-y-4 text-[15px] leading-relaxed text-muted-foreground">
                <p>
                  I studied mathematics at UTM and spent a lot of university in maths competitions. After that I
                  wanted to build things: hackathons, two startups, and a small web studio making sites for clients.
                </p>
                <p>
                  SAP is where code and business meet, so that&apos;s where I ended up. I started as a technical
                  consultant at a Big Four firm on an S/4HANA implementation. Today I&apos;m an SAP integration and AI
                  consultant at VISEO, working on Integration Suite, PI/PO, CAP and SAP Business AI on BTP. I hold six
                  SAP certifications.
                </p>
                <p>
                  Nobody handed me a map when I started, so I&apos;m building one. I&apos;m also open to freelance
                  work and tutoring.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                <a href={CONTACT.cal} target="_blank" rel="noopener noreferrer" className={link}>
                  Book a call
                </a>
                <a href={`mailto:${CONTACT.email}`} className={link}>
                  Email
                </a>
                <a href={CONTACT.portfolio} target="_blank" rel="noopener noreferrer" className={link}>
                  aryff.com
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ── Maintainers ── */}
        <section id="maintainers" className="scroll-mt-24 pt-20">
          <h2 className={h2}>Maintainers</h2>
          <p className={intro}>
            Maintainers look after one learning path: they review pull requests, re-test lessons on the free trials,
            and keep the content current.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <a
              href={REPO.contributing}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-8 text-center transition-colors hover:border-brand/50"
            >
              <span className="grid size-24 place-items-center rounded-full border border-dashed border-border font-sans text-[22px] text-dim">
                +
              </span>
              <p className="mt-5 text-[15px] font-medium">This could be you</p>
              <p className="mt-1 text-[14px] text-muted-foreground">Start by contributing a lesson fix</p>
            </a>
          </div>
        </section>

        {/* ── Contributors ── */}
        <section id="contributors" className="scroll-mt-24 pt-20">
          <h2 className={h2}>Contributors</h2>
          <p className={intro}>
            Everyone who has fixed a typo, corrected a tcode or written a lesson. You can see them all on{" "}
            <a href={REPO.contributors} target="_blank" rel="noopener noreferrer" className={link}>
              GitHub
            </a>
            .
          </p>
        </section>

        {/* ── Join ── */}
        <section className="mt-16 rounded-xl bg-surface p-8 text-center md:p-12">
          <h2 className={h2}>Want to join the team?</h2>
          <p className="mx-auto max-w-xl text-[15.5px] leading-[1.7] text-muted-foreground">
            Every maintainer starts as a contributor. Pick an issue, open a pull request, and say hello.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={REPO.contributing}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center rounded-lg bg-primary px-5 text-[14px] font-medium text-primary-foreground hover:opacity-90"
            >
              Contribute
            </a>
            <Link
              href="/about"
              className="inline-flex h-11 items-center rounded-lg border border-border px-5 text-[14px] font-medium hover:border-foreground/40"
            >
              About the project
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
