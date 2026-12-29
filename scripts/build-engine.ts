/**
 * Bundles the ABAP engine into public/engine/ (not in git). Runs before `dev` and `build`.
 * Names must survive: abaplint finds its statement classes by class name.
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { gzipSync } from "node:zlib";

const out = "public/engine";
mkdirSync(out, { recursive: true });
const result = await Bun.build({
  entrypoints: ["engine/worker.ts"],
  target: "browser",
  minify: { whitespace: true, syntax: true, identifiers: false },
});
if (!result.success) {
  console.error(result.logs.join("\n"));
  process.exit(1);
}
const code = await result.outputs[0].text();
await Bun.write(`${out}/abap.js`, code);
copyFileSync("node_modules/sql.js/dist/sql-wasm.wasm", `${out}/sql-wasm.wasm`);
console.log(`engine: ${(code.length / 1e6).toFixed(1)} MB, ${(gzipSync(code).length / 1e6).toFixed(2)} MB compressed`);
export {};
