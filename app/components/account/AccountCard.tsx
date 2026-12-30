"use client";

import { useState } from "react";
import Link from "next/link";
import { FaGithub, FaGoogle } from "react-icons/fa6";
import { deleteAccount, signIn, signOut, useAccount } from "@/lib/account";
import type { ProviderId } from "@/lib/sign-in";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";

const ICONS = { github: FaGithub, google: FaGoogle };
const NAMES = { github: "GitHub", google: "Google" };
const button = "btn-quiet h-11 w-full justify-center gap-2.5";

/** What GitHub, Google or Better Auth puts behind ?error= when it sends you back. */
const problem = (code: string | null) => (code === null ? "" : code === "access_denied" ? "You said no, so nothing was stored." : "That didn't work, and nothing was stored. Try it once more.");

export default function AccountCard({ on, providers }: { on: boolean; providers: ProviderId[] }) {
  const mounted = useMounted();
  const account = useAccount();
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const say = message ?? (mounted ? problem(new URLSearchParams(window.location.search).get("error")) : "");
  const run = (job: () => Promise<string>) => async () => {
    setBusy(true);
    setMessage(await job().catch(() => "The site can't be reached right now. Try it in a minute."));
    setBusy(false);
  };

  if (mounted && on && account.state !== "out") {
    const checking = account.state === "checking";
    return (
      <>
        <h1 className="mb-3 text-[18px] leading-tight font-medium">{checking ? "One moment" : `Hello, ${account.name}`}</h1>
        <p className="mb-7 text-[14px] leading-relaxed text-muted-foreground" role="status">
          {account.trouble
            ? "Your account can't be reached right now. Nothing is lost: your progress is in this browser, and goes to your account as soon as it answers."
            : checking
              ? "Looking up your account."
              : `Your progress is in your account${account.at ? `, last saved ${new Date(account.at).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}` : ""}. Sign in on another computer, and it's there.`}
        </p>
        <div className="space-y-2.5">
          <Link href="/progress" className={button}>
            Your progress
          </Link>
          <button type="button" disabled={busy || checking} className={button} onClick={run(async () => ((await signOut()) ? "Signed out. Your progress is safe in your account." : "Your last steps aren't in your account yet, so you're still signed in. Check your connection and try again."))}>
            Sign out
          </button>
        </div>
        <div className="mt-7 border-t border-border pt-5 text-[14px]">
          {asking ? (
            <>
              <p className="mb-3 leading-relaxed text-muted-foreground">This deletes your name, your email address and your progress from the site. It can&apos;t be undone. What&apos;s in this browser stays.</p>
              <div className="flex gap-4">
                <button type="button" disabled={busy} className="min-h-10 text-destructive hover:underline" onClick={run(async () => ({ done: "Deleted. What you did is still in this browser.", "sign in again": "To be sure it's you, sign out, sign in again, and then delete.", failed: "The site can't be reached right now. Nothing was deleted." })[await deleteAccount()])}>
                  Delete my account
                </button>
                <button type="button" className="min-h-10 text-muted-foreground hover:text-foreground" onClick={() => setAsking(false)}>
                  Keep it
                </button>
              </div>
            </>
          ) : (
            <button type="button" className="min-h-10 text-muted-foreground hover:text-foreground" onClick={() => setAsking(true)}>
              Delete your account…
            </button>
          )}
        </div>
        <p role="alert" className="mt-3 text-[14px] text-destructive empty:hidden">
          {say}
        </p>
      </>
    );
  }

  return (
    <>
      {!on && <p className="label mb-3 text-dim">Coming soon</p>}
      <h1 className="mb-3 text-[18px] leading-tight font-medium">Sign in</h1>
      <p className="mb-7 text-[14px] leading-relaxed text-muted-foreground">
        {on ? "An account does one thing: it takes your progress along to your other computers. Every lesson, challenge and exam is open without one." : "Accounts will save your lesson progress across devices. Until then, every lesson is open without one."}
      </p>
      <div className="space-y-2.5">
        {(on ? providers : (["github", "google"] as const)).map((id) => {
          const Icon = ICONS[id];
          return (
            <button key={id} type="button" disabled={!on || busy} className={cn(button, !on && "opacity-60")} onClick={run(async () => (await signIn(id), ""))}>
              <Icon aria-hidden className="size-4" />
              Continue with {NAMES[id]}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-4 text-[14px] text-muted-foreground empty:hidden">
        {say}
      </p>
      <p className="mt-7 text-[13px] leading-relaxed text-dim">
        {on && (
          <>
            The site keeps your name, your email address and your progress. <Link href="/privacy" className="text-foreground underline underline-offset-4">What&apos;s stored</Link>
            {" · "}
          </>
        )}
        <Link href="/guides/sap-basics" className="text-foreground underline underline-offset-4">
          Go on without an account
        </Link>
      </p>
    </>
  );
}
