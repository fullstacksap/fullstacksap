"use client";

import type { Problem, RunResult, TestCase } from "@/engine/abap";

/** Talks to the ABAP worker. A program that never ends is stopped by restarting the worker. */
let worker: Worker | null = null;
let nextId = 1;
const waiting = new Map<number, { done: (v: unknown) => void; fail: (e: Error) => void }>();

const STOP_AFTER = 12_000;

function start() {
  if (worker) return worker;
  worker = new Worker("/engine/abap.js");
  worker.onmessage = ({ data }) => {
    const w = waiting.get(data.id);
    if (!w) return;
    waiting.delete(data.id);
    if (data.error) w.fail(new Error(data.error));
    else w.done(data.result);
  };
  worker.onerror = () => stop("The ABAP engine couldn't load. Check your connection and reload the page.");
  return worker;
}

function stop(reason: string) {
  worker?.terminate();
  worker = null;
  waiting.forEach((w) => w.fail(new Error(reason)));
  waiting.clear();
}

function ask<T>(message: object, limit = STOP_AFTER): Promise<T> {
  const w = start();
  const id = nextId++;
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => stop("Stopped after 12 seconds. Is there a loop that never ends?"), limit);
    waiting.set(id, {
      done: (v) => {
        clearTimeout(timer);
        resolve(v as T);
      },
      fail: (e) => {
        clearTimeout(timer);
        reject(e);
      },
    });
    w.postMessage({ id, ...message });
  });
}

/** The first call downloads about 1 MB, so it may take longer. */
export const warmUp = () => ask<Problem[]>({ type: "check", source: "REPORT zwarm." }, 60_000).catch(() => []);
export const checkAbap = (source: string) => ask<Problem[]>({ type: "check", source }, 60_000);
export const runAbap = (source: string, tests: TestCase[] = []) => ask<RunResult>({ type: "run", source, tests });
