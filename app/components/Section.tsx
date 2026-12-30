import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type HeadProps = {
  id: string;
  /** One line of facts above the title. */
  eyebrow?: ReactNode;
  title?: string;
  intro?: ReactNode;
  action?: ReactNode;
};
type Props = HeadProps & {
  /** The page's own heading. Exactly one section on each page sets it. */
  h1?: boolean;
  children?: ReactNode;
  className?: string;
};

/** The top of a page: facts, title, intro, and the one thing you can do from here. */
export function PageHead({ id, eyebrow, title = "", intro, action }: HeadProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6 pt-28 pb-12 md:pt-36 md:pb-14">
      <div className="max-w-2xl min-w-0">
        {eyebrow && <div className="label mb-4 text-dim [&_a]:transition-colors [&_a:hover]:text-foreground">{eyebrow}</div>}
        <h1 id={`${id}-title`} className={cn("leading-[1.12]", title.length > 36 ? "text-[clamp(25px,2.7vw,33px)]" : "text-[clamp(29px,3.2vw,40px)]")}>
          {title}
        </h1>
        {intro && <div className="mt-4 max-w-xl text-[16px] leading-relaxed text-pretty text-muted-foreground [&_a]:text-foreground [&_a]:underline [&_a]:decoration-foreground/30 [&_a]:underline-offset-4">{intro}</div>}
      </div>
      {action}
    </header>
  );
}

/** Shared page section. A section title and its intro are one sentence: the title in ink, the rest in grey. */
export default function Section({ id, title, h1 = false, eyebrow, intro, action, children, className }: Props) {
  return (
    <section id={id} aria-labelledby={title ? `${id}-title` : undefined} className={cn("shell scroll-mt-14", !h1 && "pt-24 md:pt-36", className)}>
      {h1 ? (
        <PageHead id={id} title={title} eyebrow={eyebrow} intro={intro} action={action} />
      ) : (
        (title || action) && (
          <header className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 md:mb-10">
            <div className="max-w-[40rem] text-[19px] leading-[1.42] tracking-[-0.015em] text-pretty text-muted-foreground md:text-[21px]">
              {title && (
                <h2 id={`${id}-title`} className="inline text-foreground">
                  {title}
                </h2>
              )}
              {intro && <> {intro}</>}
            </div>
            {action}
          </header>
        )
      )}
      {children}
    </section>
  );
}
