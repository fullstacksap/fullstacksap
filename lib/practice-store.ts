"use client";

import { recordActivity } from "./activity";
import { createStore } from "./store";

type Practice = {
  /** slug → day it was solved */
  solved: Record<string, string>;
  /** slug → what the learner typed last */
  code: Record<string, string>;
};
const store = createStore<Practice>("fss-practice-v1", { solved: {}, code: {} });

export const usePractice = store.use;
export const savedCode = (slug: string) => store.read().code[slug];

export function saveCode(slug: string, code: string | undefined) {
  store.update((p) => {
    const next = { ...p.code };
    if (code === undefined) delete next[slug];
    else next[slug] = code;
    return { ...p, code: next };
  });
}

export function markSolved(slug: string) {
  if (store.read().solved[slug]) return;
  store.update((p) => ({ ...p, solved: { ...p.solved, [slug]: new Date().toISOString().slice(0, 10) } }));
  recordActivity(1);
}
