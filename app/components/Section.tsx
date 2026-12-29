import type { ReactNode } from "react";
import { look } from "@/lib/look";
import PaperObject from "./PaperObject";

type Props = {
  id: string;
  eyebrow?: ReactNode;
  title?: string;
  /** The page's own heading. Exactly one section on each page sets it, and gets the coloured header. */
  h1?: boolean;
  /** Which colour and object the header wears (lib/look.ts). Without it: the page's id. */
  wears?: string;
  intro?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** The coloured header at the top of a page: the facts line, the title, the intro and the page's object. */
export function PageHead({ id, eyebrow, title = "", intro, action, wears }: Pick<Props, "id" | "eyebrow" | "title" | "intro" | "action" | "wears">) {
  const { tone, art } = look(wears ?? id);
  const size = title.length > 36 ? "text-[clamp(32px,4.3vw,56px)]" : "text-[clamp(38px,5.4vw,74px)]";
  return (
    <header className={`tile tone-${tone} enter mb-10 min-h-72 md:mb-14 md:flex-row md:items-stretch`}>
      <div className="relative z-1 flex min-w-0 flex-1 flex-col px-6 pt-7 pb-2 md:max-w-[62%] md:p-10 lg:p-12">
        {eyebrow && <div className="mb-6 text-[15px] font-semibold md:mb-auto md:pb-8 [&_a]:text-inherit [&_a]:underline [&_a]:underline-offset-4">{eyebrow}</div>}
        <h1 id={`${id}-title`} className={`${size} leading-[0.97] font-extrabold tracking-[-0.035em] text-balance`}>
          {title}
        </h1>
        {intro && <div className="mt-4 max-w-xl text-[16.5px] leading-relaxed opacity-90 md:text-[17.5px] [&_a]:text-inherit [&_a]:underline [&_a]:underline-offset-4">{intro}</div>}
        {action && <div className="head-action mt-6">{action}</div>}
      </div>
      <PaperObject name={art} priority sizes="(min-width: 768px) 440px, 300px" className="mx-auto w-52 self-end object-contain object-bottom md:absolute md:right-0 md:bottom-0 md:h-[min(96%,24rem)] md:w-[38%] lg:right-6" />
    </header>
  );
}

/** Shared page section: one max width, one left edge, heading and intro. */
export default function Section(props: Props) {
  const { id, title, h1 = false, eyebrow, intro, action, children, className = "" } = props;
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={`scroll-mt-20 px-4 md:px-8 ${className}`}>
      <div className={`mx-auto w-full max-w-300 ${h1 ? "pb-8" : "pt-20 pb-6 md:pt-28"}`}>
        {h1 ? (
          <PageHead {...props} />
        ) : (
          (title || action) && (
            <header className="reveal mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div className="max-w-3xl">
                {eyebrow && <div className="mb-3 text-[15px] font-medium text-dim">{eyebrow}</div>}
                {title && (
                  <h2 id={`${id}-title`} className="text-[clamp(30px,4.2vw,54px)] leading-[1.02] font-extrabold text-balance">
                    {title}
                  </h2>
                )}
                {intro && <div className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted-foreground">{intro}</div>}
              </div>
              {action}
            </header>
          )
        )}
        {children && <div className={h1 ? undefined : "reveal"}>{children}</div>}
      </div>
    </section>
  );
}
