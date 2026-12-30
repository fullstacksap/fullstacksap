import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Award, Radio, TableProperties, Workflow } from "lucide-react";
import { getCertifications } from "@/lib/certifications";
import { NOW, trialNotice } from "@/lib/now";
import { TCODES, tcodeSlug } from "@/lib/reference";
import type { Tone } from "@/lib/tones";
import { cn } from "@/lib/utils";
import FlapBoard from "../FlapBoard";
import Spotlight from "../Spotlight";
import LabTile from "./LabTile";

/** The first codes on the board: common ones whose name fits. */
const BOARD = ["SE16H", "ST22", "SM37", "MM43", "SU53", "BD87", "SE38", "ME21N", "VA01", "SM59", "WE02", "SE80", "FB03", "ST05", "PFCG", "SPAU", "SM12", "MIGO", "SE11", "VF01"];
export const boardRows = () => BOARD.flatMap((code) => TCODES.filter((t) => t.code === code && t.name.length <= 21).map((t) => ({ code: t.code, name: t.name, slug: tcodeSlug(t.code) })));

type TileProps = { href: string; title: string; text: string; icon: ReactNode; tone: Tone; className?: string; children: ReactNode };
/** A working thing in a card. The title bar opens the page with more of it. */
function Tile({ href, title, text, icon, tone, className, children }: TileProps) {
  return (
    <article data-tone={tone} className={cn("panel lit flex min-w-0 flex-col", className)}>
      <Link href={href} className="panel-head group relative z-1 transition-colors hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset">
        <span className="text-tone [&>svg]:size-4">{icon}</span>
        <span className="min-w-0 truncate">
          <span className="font-medium">{title}</span> <span className="text-dim max-sm:hidden">{text}</span>
        </span>
        <ArrowRight aria-hidden className="ml-auto size-4 shrink-0 text-dim transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:text-foreground" />
      </Link>
      <div className="relative z-1 flex flex-1 items-center justify-center">{children}</div>
    </article>
  );
}

const lineClass = "flex items-center gap-3 border-b border-border px-5 py-3 text-[14px] last:border-0";

/** Four things that work right here: a lab, the tcode board, the exams, the trial's status. */
export default async function Bench() {
  const cleared = (await trialNotice()) === "clear";
  const systems = NOW.systems.filter((s) => s.state !== "gone").slice(0, 7);
  return (
    <Spotlight className="grid gap-4 lg:grid-cols-3">
      <Tile href="/labs/iflow" title="Break an iFlow" text="Press a station, then see which orders still arrive." icon={<Workflow />} tone="cyan" className="lg:col-span-2">
        <LabTile />
      </Tile>
      <Tile href="/now" title="Is the SAP trial back?" text="" icon={<Radio />} tone="teal">
        <ul className="w-full self-stretch py-1">
          {systems.map((s) => {
            const on = s.state === "on" || (s.live === "btp" && cleared);
            return (
              <li key={s.name} className={lineClass}>
                <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", on ? "bg-live" : "bg-destructive")} />
                <span className="min-w-0 truncate">{s.name}</span>
                <span className={cn("ml-auto shrink-0", on ? "text-live" : "text-destructive")}>{on ? "works" : "offline"}</span>
              </li>
            );
          })}
        </ul>
      </Tile>
      <Tile href="/certifications" title="Practise for the exam" text="" icon={<Award />} tone="amber">
        <ul className="w-full self-stretch py-1">
          {getCertifications().map((c) => (
            <li key={c.slug} className="border-b border-border last:border-0">
              <Link href={`/certifications/${c.slug}`} className={cn(lineClass, "border-0 transition-colors hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset")}>
                <span className="w-[4.75rem] shrink-0 font-mono text-[13px] text-tone">{c.code}</span>
                <span className="min-w-0 truncate text-muted-foreground">{c.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Tile>
      <Tile href="/reference/tcodes" title={`${TCODES.length} transaction codes`} text="Search one, and the board turns to it." icon={<TableProperties />} tone="blue" className="lg:col-span-2">
        <div className="w-full p-5 md:p-7">
          <FlapBoard rows={boardRows()} />
        </div>
      </Tile>
    </Spotlight>
  );
}
