import type { Metadata } from "next";
import Link from "next/link";
import Section from "../../components/Section";
import BtpLandscapeLab from "../../components/labs/BtpLandscapeLab";
import { TRACK } from "../../components/labs/btpTrack.mjs";
import type { Track } from "../../components/labs/BtpTrack";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Lab: break a BTP landscape",
  description:
    "One request from a Fiori app on SAP BTP to S/4HANA on-premise. Switch off a piece, see what breaks, and learn what you'd check on a real system.",
  path: "/labs/btp-landscape",
});

const mono = "font-mono uppercase tracking-[0.14em]";

export default function BtpLandscapeLabPage() {
  return (
    <main className="pt-24">
      <Section h1
        id="lab"
        eyebrow="Lab 01 · after SAP Basics · runs in your browser"
        title="Break a BTP landscape."
        intro={
          <>
            Most BTP tickets are not code bugs. A role is missing, a destination has the wrong name, a Cloud Connector
            dropped. Below, the ball is one request and every gate is a piece it needs. Drop a gate, see where the request stops, and learn the symptom it causes. Then try <em>Mystery fault</em>: you
            get only the symptom and have to name the piece.
          </>
        }
        action={
          <Link href="/labs" className={`text-[11px] text-brand hover:underline ${mono}`}>
            ← All labs
          </Link>
        }
      >
        <BtpLandscapeLab track={TRACK as Track} />
        <p className="mt-10 max-w-2xl text-[14px] leading-relaxed text-dim">
          This is a model, not a live system. The symptoms are described, not quoted, because exact messages change
          between releases. The checks are the ones you&apos;d run on a real subaccount.
        </p>
      </Section>
    </main>
  );
}
