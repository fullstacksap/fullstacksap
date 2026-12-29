import type { Metadata } from "next";
import { REPO_URL, SITE_NAME, SITE_URL } from "./site";

export const SITE_DESCRIPTION =
  "Learn SAP for free: step-by-step guides, ABAP you can run in the browser, certification practice, tcodes and a glossary. Open source, no sign-up.";

type PageMeta = {
  title: string;
  description: string;
  /** Path from the site root, e.g. "/about". */
  path: string;
  /** Use the title as-is, without the " · fullstackSAP" suffix. */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  /** ISO date, for lessons (frontmatter `lastVerified`). */
  modifiedTime?: string;
  section?: string;
  /** The route has its own opengraph-image.tsx. Leave images unset so Next.js uses it. */
  ownImage?: boolean;
};

/**
 * Metadata for one page: title, description, canonical, Open Graph and X card.
 *
 * Next.js replaces a parent's `openGraph` object instead of merging it, so every
 * page builds the full block here. A config `images` value beats an image file,
 * so routes with their own `opengraph-image.tsx` pass `ownImage`.
 */
/** The site share image (app/opengraph-image.tsx), for pages without their own. */
const DEFAULT_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "fullstackSAP: learn SAP development for free, step by step",
};

export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  modifiedTime,
  section,
  ownImage,
}: PageMeta): Metadata {
  const images = ownImage ? undefined : [DEFAULT_IMAGE];
  const ogTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      ...(images ? { images } : {}),
      ...(type === "article" ? { modifiedTime, section } : {}),
    },
    twitter: { card: "summary_large_image", title: ogTitle, description, ...(images ? { images } : {}) },
  };
}

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;

/** Shared "who publishes this" node for JSON-LD. */
export const ORGANIZATION = {
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  sameAs: [REPO_URL],
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}
