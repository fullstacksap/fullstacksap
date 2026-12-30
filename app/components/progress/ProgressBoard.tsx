"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { useAccount } from "@/lib/account";
import { useProgress } from "@/lib/progress";
import { useCerts } from "@/lib/cert-store";
import { usePractice } from "@/lib/practice-store";
import { useMounted } from "@/lib/store";
import { cn } from "@/lib/utils";
import { trackTone } from "@/lib/tones";
import ActivityGrid from "../practice/ActivityGrid";
import { quietButton } from "../practice/bits";

type PathInfo = { slug: string; title: string; lessons: { slug: string; title: string }[] };
type CertInfo = { slug: string; code: string; title: string; questions: number };

const KEYS = ["fss-progress-v1", "fss-practice-v1", "fss-certs-v1", "fss-activity-v1"];

function Bar({ value, of }: { value: number; of: number }) {
  return (
    <div aria-hidden className="h-1.5 overflow-hidden rounded-full bg-border">
      <div className="h-full bg-tone" style={{ width: `${of ? (value / of) * 100 : 0}%` }} />
    </div>
  );
}

export default function ProgressBoard({ paths, challenges, certs, signIn }: { paths: PathInfo[]; challenges: number; certs: CertInfo[]; signIn: boolean }) {
  const mounted = useMounted();
  const lessons = useProgress();
  const solved = Object.keys(usePractice().solved).length;
  const cert = useCerts();
  const account = useAccount();
  const file = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  function save() {
    const data = Object.fromEntries(KEYS.map((k) => [k, JSON.parse(localStorage.getItem(k) ?? "null")]));
    const url = URL.createObjectURL(new Blob([JSON.stringify({ app: "fullstackSAP", saved: new Date().toISOString(), data }, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "fullstacksap-progress.json" });
    a.click();
    URL.revokeObjectURL(url);
  }

  async function restore(f?: File) {
    if (!f) return;
    try {
      const { app, data } = JSON.parse(await f.text());
      if (app !== "fullstackSAP") throw new Error();
      for (const k of KEYS) if (data[k] && typeof data[k] === "object") localStorage.setItem(k, JSON.stringify(data[k]));
      window.location.reload();
    } catch {
      setMessage("That isn't a progress file from this site.");
    }
  }

  const total = paths.reduce((n, p) => n + p.lessons.length, 0);
  const done = paths.reduce((n, p) => n + p.lessons.filter((l) => lessons[`${p.slug}/${l.slug}`]).length, 0);

  return (
    <div className={cn(!mounted && "invisible")}>
      <div className="mb-10 grid gap-4 md:grid-cols-2">
        <div className="panel p-5">
          <ActivityGrid />
        </div>
        <dl className="grid grid-cols-2 gap-4">
          {[
            ["Lessons", done, total],
            ["Challenges", solved, challenges],
          ].map(([k, a, b]) => (
            <div key={k} className="panel p-5">
              <dt className="label mb-2 text-dim">{k}</dt>
              <dd className="text-[21px] leading-none font-medium">
                {a}
                <span className="text-[15px] font-normal text-dim"> of {b}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <h2 className="mb-4 text-[17px] font-medium">Paths</h2>
      <ul className="mb-12 grid gap-x-10 gap-y-5 md:grid-cols-2">
        {paths.map((p) => {
          const n = p.lessons.filter((l) => lessons[`${p.slug}/${l.slug}`]).length;
          const next = p.lessons.find((l) => !lessons[`${p.slug}/${l.slug}`]);
          return (
            <li key={p.slug} data-tone={trackTone(p.slug)}>
              <p className="mb-2 flex items-baseline justify-between gap-4 text-[14px]">
                <Link href={next ? `/guides/${p.slug}/${next.slug}` : `/guides/${p.slug}`} className="truncate font-medium underline-offset-4 hover:underline">
                  {p.title}
                </Link>
                <span className="shrink-0 text-[14px] text-dim">
                  {n} of {p.lessons.length}
                </span>
              </p>
              <Bar value={n} of={p.lessons.length} />
            </li>
          );
        })}
      </ul>

      <h2 className="mb-4 text-[17px] font-medium">Certifications</h2>
      <ul className="panel mb-12 divide-y divide-border px-5">
        {certs.map((c) => {
          const right = Object.entries(cert.answers).filter(([k, v]) => v && k.startsWith(`${c.slug}/`)).length;
          return (
            <li key={c.slug}>
              <Link href={`/certifications/${c.slug}`} className="grid grid-cols-[6rem_minmax(0,1fr)_auto] items-center gap-4 py-3 hover:bg-hover">
                <span className="text-[14px] text-dim">{c.code}</span>
                <Bar value={right} of={c.questions} />
                <span className="w-36 text-right text-[14px] text-dim">
                  {cert.best[c.slug] !== undefined ? `best round ${cert.best[c.slug]}%` : `${right} of ${c.questions} right`}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      <h2 className="mb-2 text-[17px] font-medium">Keep it</h2>
      <p className="mb-4 max-w-2xl text-[14px] leading-relaxed text-muted-foreground">
        {account.state === "in" ? (
          <>All of this is also in your account, {account.name}. Sign in on another computer, and it&apos;s there. The file is for you to keep.</>
        ) : (
          <>
            All of this is stored in this browser and nowhere else. If you clear your browser data, it&apos;s gone. Save a file from time to time, or to move to another computer.
            {signIn && (
              <>
                {" "}
                Or{" "}
                <Link href="/sign-in" className="text-foreground underline underline-offset-4">
                  sign in
                </Link>
                , and it comes along by itself.
              </>
            )}
          </>
        )}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} className={quietButton}>
          Save to a file
        </button>
        <button type="button" onClick={() => file.current?.click()} className={quietButton}>
          Load a file
        </button>
        <input ref={file} type="file" accept="application/json" aria-label="Progress file" className="hidden" onChange={(e) => restore(e.target.files?.[0])} />
        <span role="status" className="text-[14px] text-destructive">
          {message}
        </span>
      </div>
    </div>
  );
}
