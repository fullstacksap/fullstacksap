"use client";

import { useSyncExternalStore } from "react";

/**
 * Lesson progress, saved in this browser only (localStorage).
 * Key: "<track>/<lesson>", value: ISO date it was marked done.
 * When sign-in ships, this store is merged into the account on first sign-in.
 */
export type Progress = Record<string, string>;

const KEY = "fss-progress-v1";
const EVENT = "fss-progress";
const EMPTY: Progress = {};

let lastRaw: string | null = null;
let lastValue: Progress = EMPTY;

function read(): Progress {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(KEY);
  } catch {
    return EMPTY; // storage blocked (private mode, embedded preview)
  }
  if (raw === lastRaw) return lastValue;
  lastRaw = raw;
  try {
    const parsed = raw ? JSON.parse(raw) : {};
    lastValue = parsed && typeof parsed === "object" ? (parsed as Progress) : EMPTY;
  } catch {
    lastValue = EMPTY;
  }
  return lastValue;
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange); // other tabs
  window.addEventListener(EVENT, onChange); // this tab
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setLessonDone(key: string, done: boolean) {
  const next = { ...read() };
  if (done) next[key] = new Date().toISOString().slice(0, 10);
  else delete next[key];
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: nothing to save to. The button simply won't stick.
  }
  window.dispatchEvent(new Event(EVENT));
}

export const lessonKey = (track: string, lesson: string) => `${track}/${lesson}`;
