import { SITE_URL } from "./site";

/**
 * Sign-in is optional, for the visitor and for whoever runs this site. It's on when a database, a secret
 * and at least one provider are set (see .env.example). Without them the site is the same, minus the button.
 */
const env = process.env;

/** `scope` is what GitHub and Google ask people to agree to. As little as it takes. */
export const PROVIDERS = [
  { id: "github", name: "GitHub", clientId: env.GITHUB_CLIENT_ID, clientSecret: env.GITHUB_CLIENT_SECRET, scope: ["user:email"] },
  { id: "google", name: "Google", clientId: env.GOOGLE_CLIENT_ID, clientSecret: env.GOOGLE_CLIENT_SECRET, scope: ["openid", "email", "profile"] },
] as const;

export type ProviderId = (typeof PROVIDERS)[number]["id"];

/** Which buttons to show. */
export const providersOn = PROVIDERS.filter((p) => p.clientId && p.clientSecret).map((p) => p.id);

export const signInOn = Boolean(env.DATABASE_URL && env.BETTER_AUTH_SECRET && providersOn.length);

export const authUrl = env.BETTER_AUTH_URL ?? SITE_URL;
