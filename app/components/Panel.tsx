import type { ReactNode } from "react";
import type { Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";

type Props = { title: ReactNode; meta?: ReactNode; icon?: ReactNode; tone?: Tone; className?: string; children: ReactNode };

/** A card with a title bar: what it is on the left, one fact on the right. */
export default function Panel({ title, meta, icon, tone, className, children }: Props) {
  return (
    <div data-tone={tone} className={cn("panel flex flex-col", className)}>
      <div className="panel-head">
        {icon && <span className="grid place-items-center text-tone [&>svg]:size-4">{icon}</span>}
        <span className="min-w-0 truncate font-medium">{title}</span>
        {meta && <span className="ml-auto shrink-0 text-[13px] text-dim">{meta}</span>}
      </div>
      {children}
    </div>
  );
}
