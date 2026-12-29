/**
 * The one public address, for canonical links, the sitemap, RSS and share images.
 * Not an environment variable on purpose: an old value in the hosting settings once
 * told search engines that the real site lives somewhere else.
 */
export const SITE_URL = "https://www.fullstacksap.com";

export const SITE_NAME = "fullstackSAP";

/** The public repo, and the pages contributors land on. */
export const REPO_URL = "https://github.com/fullstacksap/fullstacksap";
export const REPO = {
  home: REPO_URL,
  newIssue: `${REPO_URL}/issues/new/choose`,
  contributing: `${REPO_URL}/blob/main/CONTRIBUTING.md`,
  contributors: `${REPO_URL}/graphs/contributors`,
  discussions: `${REPO_URL}/discussions`,
  goodFirstIssues: `${REPO_URL}/issues?q=is%3Aopen+label%3A%22good+first+issue%22`,
};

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
