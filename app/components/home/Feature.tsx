import type { ReactNode } from "react";
import Link from "next/link";

/** One numbered feature row: copy on one side, a live preview on the other. */
export default function Feature({
  n,
  of,
  name,
  title,
  body,
  href,
  cta,
  preview,
  flip,
}: {
  n?: number;
  of?: number;
  name: string;
  title: string;
  body: ReactNode;
  href?: string;
  cta?: string;
  preview: ReactNode;
  flip?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 border-t border-border py-16 lg:grid-cols-2 lg:gap-16">
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <p className="label mb-5 text-dim">
          {n && of ? (
            <>
              {String(n).padStart(2, "0")} / {String(of).padStart(2, "0")}
              <span className="ml-4">{name}</span>
            </>
          ) : (
            name
          )}
        </p>
        <h3 className="mb-5 text-[clamp(26px,3vw,38px)] leading-[1.12] font-bold">{title}</h3>
        <div className="max-w-md text-[16px] leading-relaxed text-muted-foreground">{body}</div>
        {href && cta && (
          <Link
            href={href}
            className="mt-7 inline-block font-mono text-[13px] underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
          >
            {cta} →
          </Link>
        )}
      </div>
      <div className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>{preview}</div>
    </div>
  );
}
