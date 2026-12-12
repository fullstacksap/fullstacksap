import Link from "next/link";
import CountUp from "@/components/reactbits/CountUp";
import { getPublishedLessons, isTrackOpen } from "@/lib/guides";
import { TRACKS, getTrack } from "@/lib/tracks";

/**
 * HomeCrew's problems, each mapped to the path that solves it (see the
 * homecrew-case skill). It shows why each technology exists before anyone opens
 * a lesson. Only open paths link; the full ordered list lives on /guides.
 */
const CASES: { slug: string; situation: string; build: string }[] = [
  {
    slug: "sap-basics",
    situation: "A mall orders 50 air-con units. Delivery, invoice and payment all run through S/4HANA.",
    build: "Follow Order to Cash document by document, and see where it hurts.",
  },
  {
    slug: "cap",
    situation: "Mr Tan books a leaking-pipe repair online at 11 pm.",
    build: "Build the booking and job tracking app on your laptop, from cds init.",
  },
  {
    slug: "abap-basics",
    situation: "A sales order is blocked because the customer owes too much.",
    build: "Write the credit check behind it in classic ABAP.",
  },
  {
    slug: "abap-cloud",
    situation: "The same bookings, built inside S/4HANA instead of on BTP.",
    build: "Model them with CDS and RAP, then compare the two approaches.",
  },
  {
    slug: "fiori",
    situation: "A technician checks van stock and ticks off the job on a phone.",
    build: "Put a Fiori app on top of the booking service.",
  },
  {
    slug: "integration-suite",
    situation: "A dispatch in Field Service Management must reach S/4HANA, and WhatsApp tells the customer.",
    build: "Build the iFlows between them, and debug one that fails.",
  },
  {
    slug: "business-ai",
    situation: "A customer sends a photo of a dripping unit instead of a description.",
    build: "Have an LLM read it, pick the trade and urgency, and route the job.",
  },
];

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="min-w-0">
      <CountUp to={value} duration={1.2} trigger="view" className="font-mono text-[32px] leading-none font-extrabold tabular-nums" />
      <p className="label mt-2 text-dim">{label}</p>
    </div>
  );
}

export default function CaseFile() {
  const live = TRACKS.reduce((n, t) => n + getPublishedLessons(t.slug).length, 0);
  const open = TRACKS.filter((t) => isTrackOpen(t.slug)).length;

  return (
    <div>
      <div className="mb-8 grid max-w-md grid-cols-3 gap-6">
        <Stat value={live} label="Lessons live" />
        <Stat value={open} label="Paths open" />
        <Stat value={TRACKS.length} label="Paths in total" />
      </div>

      <ol className="overflow-hidden rounded-xl border border-border bg-card">
        {CASES.map((c, i) => {
          const track = getTrack(c.slug);
          const open = isTrackOpen(c.slug);
          const count = getPublishedLessons(c.slug).length;
          const row = (
            <div className="grid grid-cols-[2.25rem_1fr] gap-x-4 gap-y-3 px-5 py-5 md:grid-cols-[2.5rem_1fr_13rem] md:items-center">
              <span className="font-mono text-[12px] text-dim">{String(i + 1).padStart(2, "0")}</span>
              <div className="min-w-0">
                <p className="text-[15.5px] leading-snug">{c.situation}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted-foreground">{c.build}</p>
              </div>
              <div className="col-start-2 flex items-center gap-3 md:col-start-3 md:justify-end">
                <span className="font-mono text-[12.5px] font-bold uppercase">{track?.title}</span>
                {open ? (
                  <span className="label rounded-full border border-live-border px-2 py-0.5 text-[9.5px] text-live">
                    {count} live →
                  </span>
                ) : (
                  <span className="label rounded-full border border-border px-2 py-0.5 text-[9.5px] text-dim">Soon</span>
                )}
              </div>
            </div>
          );
          return (
            <li key={c.slug} className="border-b border-border last:border-0">
              {open ? (
                <Link
                  href={`/guides/${c.slug}`}
                  className="block transition-colors duration-(--dur-fast) hover:bg-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                >
                  {row}
                </Link>
              ) : (
                row
              )}
            </li>
          );
        })}
      </ol>

      <Link
        href="/guides"
        className="mt-6 inline-block font-mono text-[13px] underline decoration-foreground/40 underline-offset-4 hover:decoration-foreground"
      >
        All {TRACKS.length} paths in order, electives included →
      </Link>
    </div>
  );
}
