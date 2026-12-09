import Link from "next/link";
import { getPublishedLessons } from "@/lib/guides";

/** "Start where you are": one entry per kind of reader. Only live lessons link. */
export default function StartPanel() {
  const first = getPublishedLessons("sap-basics")[0];

  const rows = [
    {
      who: "New to SAP",
      where: "SAP Basics · 01",
      title: first?.frontmatter.title ?? "What SAP actually is",
      meta: first ? `${first.readingTime} min` : "",
      href: first ? `/guides/sap-basics/${first.slug}` : undefined,
    },
    { who: "I write classic ABAP", where: "ABAP Cloud", title: "From reports to RAP and CDS" },
    { who: "I want to build apps on BTP", where: "CAP", title: "Your first CAP service, on your laptop" },
    { who: "I look after interfaces", where: "Integration Suite", title: "Your first iFlow, and how it fails" },
  ];

  return (
    <div className="rounded-xl border border-border bg-card/90 shadow-[6px_6px_0_0_var(--offset-shadow)] backdrop-blur">
      <p className="label border-b border-border px-5 py-3.5 text-brand">Start where you are</p>
      <ul>
        {rows.map((r) => {
          const body = (
            <div className="flex items-center gap-4 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="label mb-1.5 text-dim">{r.who}</p>
                <p className="text-[15px]">
                  <span className="mr-2 font-mono text-[12px] text-brand">{r.where}</span>
                  {r.title}
                </p>
              </div>
              <span className="label shrink-0 text-[10px] text-dim">{r.href ? `${r.meta} →` : "Upcoming"}</span>
            </div>
          );
          return (
            <li key={r.who} className="border-b border-border">
              {r.href ? (
                <Link href={r.href} className="block transition-colors hover:bg-hover">
                  {body}
                </Link>
              ) : (
                <div className="opacity-45">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
      <Link href="/guides" className="label block px-5 py-3.5 text-muted-foreground hover:text-foreground">
        See every track ↓
      </Link>
    </div>
  );
}
