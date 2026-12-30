"use client";

import { useSyncExternalStore } from "react";

/** Fired in this tab when the value under `key` changes. Other tabs get the browser's own "storage" event. */
export const changed = (key: string) => `store:${key}`;

/**
 * A small value kept in this browser (localStorage), shared between components
 * and tabs. Reading never fails: blocked or broken storage gives the empty value.
 */
export function createStore<T extends object>(key: string, empty: T) {
  const event = changed(key);
  let lastRaw: string | null = null;
  let lastValue = empty;

  const read = (): T => {
    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return lastValue;
    }
    if (raw === lastRaw) return lastValue;
    lastRaw = raw;
    try {
      const parsed = raw ? JSON.parse(raw) : null;
      lastValue = parsed && typeof parsed === "object" ? { ...empty, ...parsed } : empty;
    } catch {
      lastValue = empty;
    }
    return lastValue;
  };

  const subscribe = (onChange: () => void) => {
    window.addEventListener("storage", onChange);
    window.addEventListener(event, onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener(event, onChange);
    };
  };

  return {
    read,
    use: () => useSyncExternalStore(subscribe, read, () => empty),
    update(change: (value: T) => T) {
      const next = change(read());
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // Storage blocked: keep it for this visit.
        lastValue = next;
      }
      window.dispatchEvent(new Event(event));
    },
  };
}

const never = () => () => {};
/** True after hydration, so date-dependent parts don't differ between server and browser. */
export const useMounted = () => useSyncExternalStore(never, () => true, () => false);
