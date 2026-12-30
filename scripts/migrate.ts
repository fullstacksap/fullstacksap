/**
 * Creates the tables for sign-in, before each build. Safe to run again: it only adds what's missing.
 * Without a database there's nothing to do.
 */
import { getMigrations } from "better-auth/db/migration";
import { db, getAuth } from "../lib/auth";

if (!process.env.DATABASE_URL) {
  console.log("sign-in is off: no DATABASE_URL");
} else {
  const { runMigrations, toBeCreated } = await getMigrations(getAuth().options);
  await runMigrations();
  await db().query(`create table if not exists progress (
    user_id text primary key references "user" (id) on delete cascade,
    data jsonb not null,
    version integer not null default 1,
    updated_at timestamptz not null default now()
  )`);
  await db().end();
  console.log(`tables are ready${toBeCreated.length ? `, new: ${toBeCreated.map((t) => t.table).join(", ")}` : ""}`);
}
