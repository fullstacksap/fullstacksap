"use client";

import { clean, merge, same, STORES, type Work } from "./merge";
import type { ProviderId } from "./sign-in";
import { changed, createStore } from "./store";

/**
 * The account, seen from the browser. The stores in localStorage stay the source for every component.
 * This file keeps them in step with the server, in the background, and only for people who signed in.
 */
type Account = {
  /** "checking" is after a click on a button, until the server has said who came back. */
  state: "out" | "checking" | "in";
  name: string;
  /** When the last sync worked. */
  at: string | null;
  trouble: boolean;
};

const OUT: Account = { state: "out", name: "", at: null, trouble: false };
const account = createStore<Account>("fss-account-v1", OUT);
/** What the browser and the account both had after the last sync, and whose account it was. */
const agreed = createStore<{ user: string | null; data: Work }>("fss-synced-v1", { user: null, data: {} });

export const useAccount = account.use;

/* ---- The five stores as one document ---- */

const names = Object.keys(STORES) as (keyof typeof STORES)[];

function readWork(): Work {
  const raw = names.map((name) => {
    try {
      return [name, JSON.parse(localStorage.getItem(STORES[name]) ?? "null")];
    } catch {
      return [name, null];
    }
  });
  return clean(Object.fromEntries(raw));
}

let writing = false;
function writeWork(work: Work) {
  const now = readWork();
  writing = true;
  for (const name of names) {
    if (same(now[name], work[name])) continue;
    localStorage.setItem(STORES[name], JSON.stringify(work[name]));
    window.dispatchEvent(new Event(changed(STORES[name])));
  }
  writing = false;
}

/* ---- Sync ---- */

const json = (method: string, body: unknown): RequestInit => ({ method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

async function exchange(tries = 3): Promise<void> {
  const answer = await fetch("/api/progress", { cache: "no-store" });
  if (answer.status === 401) return account.update(() => OUT);
  if (!answer.ok) throw new Error(`Sync: ${answer.status}`);
  const { user, data, version } = (await answer.json()) as { user: { id: string; name: string }; data: Work; version: number };

  const last = agreed.read();
  const before = readWork();
  const joined = merge(last.user === user.id ? last.data : {}, before, data);
  if (!same(joined, data)) {
    const saved = await fetch("/api/progress", json("PUT", { data: joined, version }));
    if (saved.status === 409 && tries > 1) return exchange(tries - 1);
    if (!saved.ok) throw new Error(`Sync: ${saved.status}`);
  }
  // You may have finished something while this was on its way.
  writeWork(merge(before, readWork(), joined));
  agreed.update(() => ({ user: user.id, data: joined }));
  account.update(() => ({ state: "in", name: user.name, at: new Date().toISOString(), trouble: false }));
}

/** One at a time, also between tabs: they share the same localStorage. */
const alone = async (job: () => Promise<void>) => {
  if (navigator.locks) await navigator.locks.request("fss-sync", job);
  else await job();
};

async function sync() {
  try {
    await alone(() => exchange());
    return true;
  } catch {
    account.update((a) => ({ ...a, trouble: true }));
    return false;
  }
}

/** Runs while somebody is signed in: on load, two seconds after a change, and when you come back to the tab. */
export function startSync() {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let last = Date.now();
  const now = () => {
    clearTimeout(timer);
    timer = undefined;
    last = Date.now();
    void sync();
  };
  const soon = () => {
    if (writing) return;
    clearTimeout(timer);
    timer = setTimeout(now, 2000);
  };
  const look = () => {
    if (document.hidden ? timer : Date.now() - last > 60_000) now();
  };
  const back = (e: PageTransitionEvent) => e.persisted && now();

  now();
  for (const name of names) window.addEventListener(changed(STORES[name]), soon);
  document.addEventListener("visibilitychange", look);
  window.addEventListener("pageshow", back);
  window.addEventListener("online", now);
  return () => {
    clearTimeout(timer);
    for (const name of names) window.removeEventListener(changed(STORES[name]), soon);
    document.removeEventListener("visibilitychange", look);
    window.removeEventListener("pageshow", back);
    window.removeEventListener("online", now);
  };
}

/* ---- What the buttons do ---- */

/** Leaves the site for GitHub or Google. They send you back to /sign-in. */
export async function signIn(provider: ProviderId) {
  const answer = await fetch("/api/auth/sign-in/social", json("POST", { provider, callbackURL: "/sign-in", errorCallbackURL: "/sign-in" }));
  const { url } = (await answer.json()) as { url?: string };
  if (!answer.ok || !url) throw new Error("Sign-in didn't start");
  account.update(() => ({ ...OUT, state: "checking" }));
  window.location.assign(url);
}

/** Saves first. Then this browser forgets your progress, because the next person at it isn't you. */
export async function signOut() {
  if (!(await sync())) return false;
  const answer = await fetch("/api/auth/sign-out", json("POST", {})).catch(() => null);
  if (!answer?.ok) return false;
  forget();
  writeWork(clean({}));
  return true;
}

/** Deletes the account and everything in it. What you did stays in this browser. */
export async function deleteAccount(): Promise<"done" | "sign in again" | "failed"> {
  const answer = await fetch("/api/auth/delete-user", json("POST", {})).catch(() => null);
  if (!answer) return "failed";
  if (!answer.ok) return answer.status < 500 ? "sign in again" : "failed";
  forget();
  return "done";
}

function forget() {
  account.update(() => OUT);
  agreed.update(() => ({ user: null, data: {} }));
}
