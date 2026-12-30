import { db, getAuth } from "@/lib/auth";
import { clean, MAX_BYTES } from "@/lib/merge";
import { signInOn } from "@/lib/sign-in";

const answer = (body: unknown, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

const who = async (request: Request) => (signInOn ? (await getAuth().api.getSession({ headers: request.headers }))?.user : undefined);

/** Who you are, and what you've done so far. */
export async function GET(request: Request) {
  const user = await who(request);
  if (!user) return answer({ error: "Not signed in" }, 401);
  const { rows } = await db().query("select data, version from progress where user_id = $1", [user.id]);
  return answer({ user: { id: user.id, name: user.name || user.email }, data: clean(rows[0]?.data), version: rows[0]?.version ?? 0 });
}

/** Saves only if nobody else has saved since you read it. Otherwise 409: read again, join, try again. */
export async function PUT(request: Request) {
  const user = await who(request);
  if (!user) return answer({ error: "Not signed in" }, 401);

  const text = await request.text();
  if (Buffer.byteLength(text) > MAX_BYTES) return answer({ error: "Too big" }, 413);
  let body: { data?: unknown; version?: unknown };
  try {
    body = JSON.parse(text);
  } catch {
    return answer({ error: "Not JSON" }, 400);
  }
  if (!Number.isInteger(body?.version)) return answer({ error: "No version" }, 400);

  const data = JSON.stringify(clean(body.data));
  const { rows } =
    body.version === 0
      ? await db().query("insert into progress (user_id, data) values ($1, $2) on conflict (user_id) do nothing returning version", [user.id, data])
      : await db().query("update progress set data = $2, version = version + 1, updated_at = now() where user_id = $1 and version = $3 returning version", [user.id, data, body.version]);
  return rows[0] ? answer({ version: rows[0].version }) : answer({ error: "Changed on another device" }, 409);
}
