import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/blog";
import { getCertifications } from "@/lib/certifications";
import { NOW, trialNotice } from "@/lib/now";
import { TCODES } from "@/lib/reference";
import type { Tone } from "@/lib/look";
import { cn } from "@/lib/utils";
import projects from "@/content/open-source.json";
import PaperObject from "../PaperObject";
import FlapBoard from "./FlapBoard";

const BOARD = ["SE16H", "ST22", "SM37", "MM43", "SU53", "BD87", "SE38", "ME21N", "VA01", "SM59", "WE02", "SE80", "FB03", "ST05", "PFCG", "SPAU", "SM12", "MIGO", "SE11", "VF01"];

function Tile({ href, tone, title, text, className, children }: { href: string; tone: Tone; title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <Link href={href} className={cn(`tile tone-${tone} h-full min-h-80 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none`, className)}>
      <div className="relative z-1 p-6 md:p-7">
        <h3 className="text-[28px] leading-none font-extrabold md:text-[32px]">{title}</h3>
        <p className="mt-2.5 max-w-md text-[16px] leading-snug opacity-90">{text}</p>
      </div>
      {children}
    </Link>
  );
}

const Lamp = ({ on }: { on: boolean }) => <span aria-hidden className={cn("size-3 shrink-0 rounded-full border-2 border-[#0d1637]", on ? "bg-[#1fd08f]" : "bg-[#ff5a3c]")} />;

/** Everything next to the paths. Each tile shows the thing itself, not a description of it. */
export default async function Toolbox() {
  const certs = getCertifications();
  const talk = certs.find((c) => c.type === "scenario")!;
  const post = getAllPosts()[0];
  const board = BOARD.flatMap((code) => TCODES.filter((t) => t.code === code && t.name.length <= 21).map((t): [string, string] => [t.code, t.name]));
  const cleared = (await trialNotice()) === "clear";
  const systems = NOW.systems.filter((s) => s.state !== "gone").slice(0, 5);

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
      <Tile href="/labs" tone="sky" title="Labs" text="Machines you can break. Switch off one piece of an iFlow and see which orders still arrive." className="md:col-span-2 lg:col-span-4">
        <Image src="/town/lab-iflow.webp" alt="" aria-hidden width={1800} height={794} sizes="(min-width: 1024px) 800px, 100vw" className="object mt-auto w-full px-3 pb-5" />
      </Tile>

      <Tile href="/certifications" tone="coral" title="Exams" text={`${certs.length} of SAP's new practical exams, with tasks against the clock and scenarios to answer out loud.`} className="lg:col-span-2">
        <p className="relative z-1 mx-6 mt-auto self-start rounded-2xl bg-[#fff8ea] px-4 py-3 text-[15.5px] leading-snug font-medium text-[#0d1637] after:absolute after:-bottom-1.5 after:left-[42%] after:size-4 after:rotate-45 after:bg-inherit">
          {talk.tasks[0].title}. How would you do it?
        </p>
        <PaperObject name="business-ai" sizes="320px" className="mx-auto -mt-1 w-[74%] max-w-80" />
      </Tile>

      <Tile href="/open-source" tone="sun" title="Open source" text={`${projects.length} free tools that SAP developers use, and when you need each one.`} className="lg:col-span-2">
        <PaperObject name="open-source" sizes="300px" className="mx-auto mt-auto w-[76%] max-w-72" />
      </Tile>

      <Tile href="/reference" tone="blue" title="Reference" text={`${TCODES.length} transaction codes, the words nobody explains, ABAP you can copy, and every IDoc status.`} className="md:col-span-2 lg:col-span-4 max-md:order-first md:max-lg:order-first">
        <div className="mt-auto px-4 pb-4 md:px-6 md:pb-6">
          <FlapBoard rows={board} />
        </div>
      </Tile>

      <Tile href="/now" tone="mint" title="Is the trial back?" text="This page asks SAP every hour, so you don't have to." className="lg:col-span-3">
        <ul className="mt-auto px-6 pb-6 md:px-7 md:pb-7">
          {systems.map((s) => {
            const on = s.state === "on" || (s.live === "btp" && cleared);
            return (
              <li key={s.name} className="flex items-center gap-3 border-t-2 border-[#0d1637]/15 py-2.5 text-[15.5px] font-medium">
                <Lamp on={on} />
                <span className="min-w-0 truncate">{s.name}</span>
                <span className="ml-auto shrink-0">{on ? "works" : "offline"}</span>
              </li>
            );
          })}
        </ul>
      </Tile>

      {post && (
        <Tile href={`/blog/${post.slug}`} tone="lilac" title={post.frontmatter.title} text={`Blog, ${formatDate(post.frontmatter.date)}`} className="lg:col-span-3">
          <PaperObject name="blog" sizes="340px" className="mt-auto ml-auto w-[62%] max-w-80" />
        </Tile>
      )}
    </div>
  );
}
