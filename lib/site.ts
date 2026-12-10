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

/**
 * SAP certifications, current SAP names. `image` is the badge in public/certs;
 * leave it out and About shows a placeholder card until Ariff adds the file.
 */
export const SAP_CERTS: { name: string; image?: string }[] = [
  { name: "Solution Architect – SAP Business AI Platform", image: "/certs/btp.png" },
  { name: "SAP Business AI Platform Administrator" },
  { name: "Integration Developer", image: "/certs/cpi.png" },
  { name: "CAP Backend Developer", image: "/certs/cap.png" },
  { name: "ABAP Cloud Backend Developer", image: "/certs/abap.png" },
  // TODO(verify): badge file says "Financial Accounting"; Ariff's list says Management Accounting.
  { name: "Implementation Consultant – S/4HANA Cloud Public Edition", image: "/certs/fi.png" },
];
