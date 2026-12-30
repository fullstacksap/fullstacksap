import type { Metadata } from "next";
import { REPO } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { Star, GitPullRequest, Megaphone, HandHeart } from "lucide-react";
import Section from "../components/Section";
import Upcoming from "../components/Upcoming";

export const metadata: Metadata = pageMetadata({
  title: "Support us",
  description:
    "How to help keep fullstackSAP free and growing: star, contribute, share.",
  path: "/support",
});


const WAYS = [
  {
    icon: Star,
    title: "Star the repo",
    text: "Stars help other people find the project on GitHub. It takes one click.",
    href: REPO.home,
    cta: "Star on GitHub",
  },
  {
    icon: GitPullRequest,
    title: "Contribute",
    text: "Fix a typo, correct a tcode, or write a lesson. Every lesson is an MDX file in the repo.",
    href: REPO.contributing,
    cta: "How to contribute",
  },
  {
    icon: Megaphone,
    title: "Share it",
    text: "Know someone starting out in SAP? Send them lesson 01. That's how the community grows.",
    href: "/guides/sap-basics",
    cta: "Open lesson 01",
  },
];

const card = "flex h-full flex-col rounded-xl bg-surface p-6";

export default function SupportPage() {
  return (
    <main>
      <Section
        h1
        id="support"
        eyebrow="Support us"
        title="Help keep SAP learning free."
        intro="fullstackSAP is free and open source, built for the community. These are the ways you can help."
      >
        <ul className="grid gap-3 md:grid-cols-2">
          {WAYS.map(({ icon: Icon, title, text, href, cta }) => (
            <li key={title}>
              <div className={card}>
                <Icon aria-hidden className="mb-4 size-5 text-dim" />
                <p className="mb-2 text-[16px] font-medium">{title}</p>
                <p className="mb-6 text-[14px] leading-relaxed text-muted-foreground">{text}</p>
                {href.startsWith("/") ? (
                  <Link href={href} className="mt-auto text-[14px] text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground">
                    {cta} →
                  </Link>
                ) : (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-[14px] text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
                  >
                    {cta} ↗
                  </a>
                )}
              </div>
            </li>
          ))}
          <li>
            <Upcoming>
              <div className={card}>
                <HandHeart aria-hidden className="mb-4 size-5 text-dim" />
                <p className="mb-2 text-[16px] font-medium">Sponsor</p>
                <p className="text-[14px] leading-relaxed text-muted-foreground">
                  Financial support to cover hosting and keep lessons free. Not set up yet.
                </p>
              </div>
            </Upcoming>
          </li>
        </ul>
      </Section>
    </main>
  );
}
