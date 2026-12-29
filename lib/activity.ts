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
