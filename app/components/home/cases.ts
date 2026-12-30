/**
 * HomeCrew's problems, each with the path that solves it (see the homecrew-case skill).
 * They show why each technology exists before anyone opens a lesson. The full list lives on /guides.
 */
export const CASES: { slug: string; situation: string; build: string }[] = [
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
