"use client";

import { createStore } from "./store";

/**
 * Lesson progress, kept in this browser. Key: "<track>/<lesson>", value: the day it was marked done.
 * With sign-in, lib/account.ts keeps it in step with the account, like the other stores.
 */
export type Progress = Record<string, string>;

const store = createStore<Progress>("fss-progress-v1", {});

export const useProgress = store.use;

export function setLessonDone(key: string, done: boolean) {
  store.update((p) => {
    const next = { ...p };
    if (done) next[key] = new Date().toISOString().slice(0, 10);
    else delete next[key];
    return next;
  });
}

export const lessonKey = (track: string, lesson: string) => `${track}/${lesson}`;
