/** One place for the public URL, so the sitemap, RSS and canonical links never fall back to a placeholder. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://fullstacksap.com").replace(/\/$/, "");

export const SITE_NAME = "Full Stack SAP";
