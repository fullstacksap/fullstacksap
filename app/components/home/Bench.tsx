import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NOW, trialNotice } from "@/lib/now";
import { TCODES, tcodeSlug } from "@/lib/reference";
import { cn } from "@/lib/utils";
import FlapBoard from "../FlapBoard";
import AskTile, { type QuestionDay } from "./AskTile";
import LabTile from "./LabTile";

/** The first codes on the board: common ones whose name fits. */
const BOARD = ["SE16H", "ST22", "SM37", "MM43", "SU53", "BD87", "SE38", "ME21N", "VA01", "SM59", "WE02", "SE80", "FB03", "ST05", "PFCG", "SPAU", "SM12", "MIGO", "SE11", "VF01"];
export const boardRows = () => BOARD.flatMap((code) => TCODES.filter((t) => t.code === code && t.name.length <= 21).map((t) => ({ code: t.code, name: t.name, slug: tcodeSlug(t.code) })));

/** The thing itself on a grey ground, and one line below it that says where there's more. */
function Tile({ href, title, text, className, children }: { href: string; title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <article className={cn("flex min-w-0 flex-col", className)}>
      <div className="surface flex flex-1 items-center justify-center overflow-hidden">{children}</div>
      <Link href={href} className="group mt-3 flex items-baseline justify-between gap-4 rounded-md text-[14px] text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        <span>
          <span className="font-medium text-foreground">{title}</span> {text}
        </span>
        <ArrowRight aria-hidden className="size-3.5 shrink-0 self-center transition-transform duration-(--dur-fast) group-hover:translate-x-0.5 group-hover:text-foreground" />
      </Link>
    </article>
  );
}

/** Four things that work right here: a lab, an exam question, the trial's status, the tcode board. */
export default async function Bench({ days }: { days: QuestionDay[] }) {
  const cleared = (await trialNotice()) === "clear";
  const systems = NOW.systems.filter((s) => s.state !== "gone").slice(0, 6);
  return (
    <div className="grid gap-x-5 gap-y-10 lg:grid-cols-3">
      <Tile href="/labs/iflow" title="An iFlow you can break." text="Press a station, then see which orders still arrive." className="lg:col-span-2">
        <LabTile />
      </Tile>
      <Tile href="/certifications" title="One exam question a day." text="More for each exam.">
        <AskTile days={days} />
      </Tile>
      <Tile href="/now" title="Is the SAP trial back?" text="Checked every hour.">
        <ul className="w-full self-stretch p-5 md:p-6">
          {systems.map((s) => {
            const on = s.state === "on" || (s.live === "btp" && cleared);
            return (
              <li key={s.name} className="flex items-center gap-3 border-b border-border py-3 text-[14px] last:border-0">
                <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", on ? "bg-live" : "bg-dim")} />
                <span className="min-w-0 truncate">{s.name}</span>
                <span className={cn("ml-auto shrink-0", on ? "text-live" : "text-dim")}>{on ? "works" : "offline"}</span>
              </li>
            );
          })}
        </ul>
      </Tile>
      <Tile href="/reference/tcodes" title={`${TCODES.length} transaction codes.`} text="What each one is for, and when you need it." className="lg:col-span-2">
        <div className="w-full p-5 md:p-8">
          <FlapBoard rows={boardRows()} />
        </div>
      </Tile>
    </div>
  );
}
