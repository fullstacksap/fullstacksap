import type { Metadata } from "next";
import Link from "next/link";
import { FaGithub, FaGoogle } from "react-icons/fa6";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Accounts are coming to Full Stack SAP.",
  robots: { index: false },
};

const provider =
  "flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-border font-mono text-[13.5px] text-muted-foreground opacity-60";

/**
 * Boilerplate. No auth is wired up: the buttons are disabled and nothing is
 * collected. Swap in a real provider (e.g. Auth.js with GitHub/Google) later.
 */
export default function SignInPage() {
  return (
    <main className="grid min-h-[80svh] place-items-center px-5 pt-24">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8">
        <p className="label mb-3 text-brand">Coming soon</p>
        <h1 className="mb-3 text-[26px] leading-tight font-bold">Sign in</h1>
        <p className="mb-7 text-[15px] leading-relaxed text-muted-foreground">
          Accounts will save your lesson progress across devices. Until then, every lesson is open without one.
        </p>
        <div className="space-y-2.5">
          <button type="button" disabled className={provider}>
            <FaGithub aria-hidden className="size-4" />
            Continue with GitHub
          </button>
          <button type="button" disabled className={provider}>
            <FaGoogle aria-hidden className="size-4" />
            Continue with Google
          </button>
        </div>
        <Link
          href="/guides/sap-basics"
          className="mt-7 flex h-11 items-center justify-center rounded-full bg-foreground font-mono text-[13.5px] text-background hover:opacity-85"
        >
          Get started without an account
        </Link>
      </div>
    </main>
  );
}
