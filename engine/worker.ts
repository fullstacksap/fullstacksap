import { check, run, type TestCase } from "./abap";

export type Request = { id: number; type: "check" | "run"; source: string; tests?: TestCase[] };

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    const result = data.type === "check" ? check(data.source) : await run(data.source, data.tests ?? [], { wasmUrl: new URL("sql-wasm.wasm", self.location.href).href });
    self.postMessage({ id: data.id, result });
  } catch (e) {
    self.postMessage({ id: data.id, error: String((e as Error)?.message ?? e) });
  }
};
self.postMessage({ id: 0, result: "ready" });
