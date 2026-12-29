import Link from "next/link";
import { isTrackOpen } from "@/lib/guides";
import { TRACKS, getTrack } from "@/lib/tracks";
import PathTile from "../PathTile";

/**
 * HomeCrew's problems, each on the tile of the path that solves it (see the homecrew-case skill).
 * They show why each technology exists before anyone opens a lesson. The full list lives on /guides.
 */
const CASES: { slug: string; situation: string }[] = [
  {
    slug: "sap-basics",
    situation: "A mall orders 50 air-con units. Delivery, invoice and payment all run through S/4HANA.",
  },
  {
    slug: "cap",
    situation: "Mr Tan books a leaking-pipe repair online at 11 pm.",
  },
  {
    slug: "abap-basics",
    situation: "A sales order is blocked because the customer owes too much.",
  },
  {
    slug: "abap-cloud",
    situation: "The same bookings, built inside S/4HANA instead of on BTP.",
  },
  {
    slug: "fiori",
    situation: "A technician checks van stock and ticks off the job on a phone.",
  },
  {
    slug: "integration-suite",
    situation: "A dispatch in Field Service Management must reach S/4HANA, and WhatsApp tells the customer.",
  },
  {
    slug: "business-ai",
    situation: "A customer sends a photo of a dripping unit instead of a description.",
  },
];

export default function CaseFile() {
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CASES.filter((c) => isTrackOpen(c.slug)).map((c, i) => (
          <li key={c.slug} className={i ? undefined : "sm:col-span-2"}>
            <PathTile track={getTrack(c.slug)!} text={c.situation} wide={!i} />
          </li>
        ))}
      </ul>
      <Link href="/guides" className="key key-paper mt-7 h-12 px-5 text-[15.5px] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none">
        See all {TRACKS.length} paths
      </Link>
    </>
  );
}
