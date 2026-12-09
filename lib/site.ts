/** One place for the public URL, so the sitemap, RSS and canonical links never fall back to a placeholder. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fullstacksap.com").replace(/\/$/, "");

export const SITE_NAME = "Full Stack SAP";

export const CONTACT = {
  email: "Ariffazman485@gmail.com",
  cal: "https://cal.com/rffgrayson",
  portfolio: "https://aryff.com",
};

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aryff/" },
  { label: "GitHub", href: "https://github.com/rffgrayson" },
  { label: "X", href: "https://x.com/rffgrayson" },
  { label: "aryff.com", href: "https://aryff.com" },
];

/** SAP certifications, current SAP names. Shown on About; the count is used on Home. */
export const SAP_CERTS = [
  "Solution Architect – SAP Business AI Platform",
  "SAP Business AI Platform Administrator",
  "Integration Developer",
  "CAP Backend Developer",
  "ABAP Cloud Backend Developer",
  "Implementation Consultant – S/4HANA Cloud Public Edition, Management Accounting",
];
