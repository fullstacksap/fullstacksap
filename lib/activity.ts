"use client";

import { createStore } from "./store";

/** What the visitor did on which day, in this browser. Feeds the streak and the calendar. */
type Activity = { days: Record<string, number> };
const store = createStore<Activity>("fss-activity-v1", { days: {} });

export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export const useActivity = () => store.use().days;

export function recordActivity(points = 1) {
  const today = dayKey();
  store.update((a) => ({ days: { ...a.days, [today]: (a.days[today] ?? 0) + points } }));
}

const shift = (d: Date, days: number) => {
  const next = new Date(d);
  next.setDate(next.getDate() + days);
  return next;
};

/** Days in a row up to today. Today may still be open, so yesterday keeps the streak alive. */
export function streakOf(days: Record<string, number>, now = new Date()): number {
  let d = days[dayKey(now)] ? now : shift(now, -1);
  let n = 0;
  while (days[dayKey(d)]) {
    n++;
    d = shift(d, -1);
  }
  return n;
}

/** Same number for everyone on the same calendar day. */
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);

/** Walks a list in a fixed mixed-up order, one item for each day, without repeats until all were shown. */
export function pickOfTheDay<T>(items: T[], salt = 7, d = new Date()): T {
  const n = items.length;
  let step = Math.max(1, Math.floor(n * 0.618)) + (salt % 3);
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  while (gcd(step, n) !== 1) step++;
  return items[(dayNumber(d) * step + salt) % n];
}
