import type { Metadata } from "next";
import Section from "../components/Section";
import { pageMetadata } from "@/lib/seo";
import { signInOn } from "@/lib/sign-in";
import { REPO } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ title: "Privacy", description: "What fullstackSAP stores about you: without an account nothing, with one your name, your email address and your progress.", path: "/privacy" });

const PARTS: { title: string; text: string[] }[] = [
  {
    title: "Without an account",
    text: [
      "Your progress, your answers and the code you write stay in your own browser. They aren't sent anywhere. Clear your browser data and they're gone.",
      "The site has no ads and no tracking. Like every website, it runs on somebody's servers, and those keep technical logs with IP addresses for a while. The site is hosted by Vercel.",
    ],
  },
  {
    title: "With an account",
    text: [
      "Signing in is optional, and it does one thing: it takes your progress along to your other computers.",
      "The site stores your name, your email address, your account number at GitHub or Google, and your progress: lessons, challenges with your code, exam answers and the days you were active. The email address is only there to recognise you. You won't get mail.",
      "It doesn't store a password, because it never sees one. It also doesn't store your picture, your IP address, or the token that GitHub and Google hand over at sign-in.",
      "One cookie keeps you signed in, for up to 60 days after your last visit. A second one exists for the few minutes while you sign in.",
      "Nobody gets this data from the site, except the companies that run its servers and its database.",
    ],
  },
  {
    title: "Get it, or delete it",
    text: [
      "Under Your progress you can save everything you've done to a file.",
      "Under Sign in there's a button that deletes your account, and all of the above with it, at once. The database's own backups can hold a copy for some days longer.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main>
      <Section id="privacy" h1 eyebrow="Privacy" title="What the site knows about you." intro={signInOn ? "Without an account, nothing. With one, as little as possible." : "Nothing. Sign-in isn't switched on yet. This is what will apply when it is."}>
        <div className="max-w-2xl space-y-10">
          {PARTS.map((p) => (
            <section key={p.title}>
              <h2 className="mb-3 text-[17px] font-medium">{p.title}</h2>
              <div className="space-y-3 text-[15px] leading-relaxed text-muted-foreground">
                {p.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </section>
          ))}
          <p className="text-[14px] text-dim">
            All of this can be checked: the site is open source, and the part that stores data is in{" "}
            <a href={`${REPO.home}/tree/main/app/api`} className="text-foreground underline underline-offset-4">
              app/api
            </a>
            . Questions go to{" "}
            <a href={REPO.newIssue} className="text-foreground underline underline-offset-4">
              an issue on GitHub
            </a>
            , which everybody can read. Last changed on 30 December 2026.
          </p>
        </div>
      </Section>
    </main>
  );
}
