import { EDITIONS } from "@/lib/editions";
import type { getTrackEditions } from "@/lib/guides";
import { cn } from "@/lib/utils";

/** Where a path fits. Always the same three in the same order, so you can compare cards at a glance. */
export default function Editions({ fits, beside }: ReturnType<typeof getTrackEditions>) {
  if (beside) return <span className="text-[13px] text-dim">On BTP, beside any edition</span>;
  return (
    <span className="flex gap-3 text-[13px]">
      <span className="sr-only">For {EDITIONS.filter((e) => fits.includes(e.id)).map((e) => e.name).join(", ")}</span>
      {EDITIONS.map((e) => {
        const yes = fits.includes(e.id);
        return (
          <span key={e.id} aria-hidden title={yes ? e.long : `Not for ${e.long}`} className={cn("flex items-center gap-1.5 whitespace-nowrap", yes ? "text-muted-foreground" : "text-dim/60 line-through")}>
            <span className={cn("size-1.5 rounded-full", yes ? "bg-tone" : "bg-foreground/15")} />
            {e.name}
          </span>
        );
      })}
    </span>
  );
}
