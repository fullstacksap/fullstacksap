"use client";

import { recordActivity } from "./activity";
import { createStore } from "./store";

type CertState = {
  /** "<cert>/<question>" → last answer was right */
  answers: Record<string, boolean>;
  /** cert → best exam result in percent */
  best: Record<string, number>;
  /** "<cert>/<task>" → which points are ticked */
  points: Record<string, number[]>;
};
const store = createStore<CertState>("fss-certs-v1", { answers: {}, best: {}, points: {} });

export const useCerts = store.use;
export const answered = (cert: string) => store.read().answers && Object.fromEntries(Object.entries(store.read().answers).filter(([k]) => k.startsWith(`${cert}/`)));

export function recordAnswer(cert: string, question: string, right: boolean) {
  store.update((s) => ({ ...s, answers: { ...s.answers, [`${cert}/${question}`]: right } }));
}

export function recordExam(cert: string, percent: number) {
  store.update((s) => ({ ...s, best: { ...s.best, [cert]: Math.max(s.best[cert] ?? 0, percent) } }));
  recordActivity(1);
}

export function togglePoint(key: string, index: number) {
  store.update((s) => {
    const now = s.points[key] ?? [];
    return { ...s, points: { ...s.points, [key]: now.includes(index) ? now.filter((i) => i !== index) : [...now, index] } };
  });
}

export const clearPoints = (key: string) => store.update((s) => ({ ...s, points: { ...s.points, [key]: [] } }));
