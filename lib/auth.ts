import { betterAuth } from "better-auth";
import { Pool } from "pg";
import { authUrl, PROVIDERS } from "./sign-in";

/** Server only. Everything here waits for the first request, so a build without a database works. */
let pool: Pool | undefined;
export function db() {
  if (pool) return pool;
  pool = new Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 10_000 });
  // A small database goes to sleep and cuts idle connections. Without a listener, that would stop the server.
  pool.on("error", (error) => console.warn(`Database: ${error.message}`));
  return pool;
}

const make = () =>
  betterAuth({
    baseURL: authUrl,
    database: db(),
    socialProviders: Object.fromEntries(PROVIDERS.filter((p) => p.clientId && p.clientSecret).map((p) => [p.id, { clientId: p.clientId!, clientSecret: p.clientSecret!, disableDefaultScope: true, scope: [...p.scope] }])),
    session: { expiresIn: 60 * 60 * 24 * 60 }, // 60 days: people come back to a course after weeks
    user: { deleteUser: { enabled: true } },
    disabledPaths: ["/update-user"],
    // Keep only what the site needs: who you are, and nothing about where you are or what you own elsewhere.
    databaseHooks: {
      user: { create: { before: async (user) => ({ data: { ...user, image: null } }) } },
      session: { create: { before: async (session) => ({ data: { ...session, ipAddress: null, userAgent: null } }) } },
      account: {
        create: { before: async (account) => ({ data: { ...account, ...NO_TOKENS } }) },
        update: { before: async (account) => ({ data: { ...account, ...NO_TOKENS } }) },
      },
    },
  });

const NO_TOKENS = { accessToken: null, refreshToken: null, idToken: null };

let auth: ReturnType<typeof make> | undefined;
export const getAuth = () => (auth ??= make());
