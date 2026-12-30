import { LINE } from "@/app/components/labs/iflowLine.mjs";

/** The drawing of the iFlow lab, for the landing page: it's 50 KB, so it loads when you get near it. */
export const dynamic = "force-static";
export const GET = () => Response.json(LINE, { headers: { "cache-control": "public, max-age=86400" } });
