// Local runner for Windows machines where Application Control blocks the
// native SWC binary: forces the WASM SWC build and the webpack bundler.
// Vercel (Linux) uses the plain `next build` script and is unaffected.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const wasmDir = path.dirname(require.resolve("@next/swc-wasm-nodejs/package.json"));
const args = process.argv.slice(2);
const cmd = args[0];
const extra = cmd === "dev" || cmd === "build" ? ["--webpack"] : [];
const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), ...args, ...extra], {
  stdio: "inherit",
  env: { ...process.env, NEXT_TEST_WASM_DIR: wasmDir },
});
child.on("exit", (code) => process.exit(code ?? 1));
