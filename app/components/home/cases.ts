/**
 * HomeCrew's problems, each with the path that solves it (see the homecrew-case skill).
 * They show why each technology exists before anyone opens a lesson. The full list lives on /guides.
 */
export const CASES: { slug: string; situation: string }[] = [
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
