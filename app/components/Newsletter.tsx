"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";

const mono = "font-mono uppercase tracking-[0.14em]";

type Status = "idle" | "invalid" | "demo";

/**
 * Demo only: nothing is sent or stored yet. When a provider is chosen
 * (Buttondown, Substack, ...), post `email` to it inside onSubmit.
 */
export default function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    setStatus(ok ? "demo" : "invalid");
  }

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="relative z-5 border-t border-border px-5 py-16 md:px-10"
    >
      <div className="mx-auto w-full max-w-350">
        <div className="relative grid gap-8 border border-border bg-card/40 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,28rem)] lg:items-center lg:gap-12">
          <span aria-hidden className="pointer-events-none absolute -top-px -left-px size-3 border-t border-l border-primary" />
          <span aria-hidden className="pointer-events-none absolute -top-px -right-px size-3 border-t border-r border-primary" />
          <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px size-3 border-b border-l border-primary" />
          <span aria-hidden className="pointer-events-none absolute -right-px -bottom-px size-3 border-r border-b border-primary" />

          <div>
            <p className={`mb-3 text-[10px] text-brand ${mono}`}>
              Newsletter · Opens soon
            </p>
            <h2
              id={`${id}-title`}
              className="mb-3 text-[clamp(26px,3.4vw,38px)] leading-tight font-extrabold tracking-[-0.02em]"
            >
              Catch up on SAP.
            </h2>
            <p className="max-w-xl text-muted-foreground">
              Where SAP development is heading, and what it means for you.
              Every two weeks.
            </p>
          </div>

          <form onSubmit={onSubmit} noValidate>
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id={`${id}-email`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                aria-invalid={status === "invalid"}
                aria-describedby={`${id}-msg`}
                className="h-11 min-w-0 flex-1 rounded-none border border-border bg-background px-3 font-mono text-[13px] text-foreground placeholder:text-dim focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              />
              <Button
                type="submit"
                size="lg"
                className={`h-11 rounded-none px-5 text-[11.5px] ${mono}`}
              >
                Subscribe
              </Button>
            </div>
            <p
              id={`${id}-msg`}
              role="status"
              aria-live="polite"
              className={`mt-3 min-h-4 text-[10.5px] ${mono} ${
                status === "invalid" ? "text-destructive" : "text-muted-foreground"
              }`}
            >
              {status === "invalid"
                ? "Enter a valid email address."
                : status === "demo"
                  ? "Not live yet. Nothing was saved or sent."
                  : "Free · Unsubscribe anytime · No spam"}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
