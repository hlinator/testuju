// usage: node scripts/merge-messages.mjs <locale> '<json>' — deep-merges into messages/<locale>.json
import fs from "node:fs";
const [loc, arg] = process.argv.slice(2);
const json = arg.startsWith("@") ? fs.readFileSync(arg.slice(1), "utf8") : arg;
const p = `messages/${loc}.json`;
const cur = JSON.parse(fs.readFileSync(p, "utf8"));
const merge = (a, b) => {
  for (const k of Object.keys(b)) a[k] = b[k] && typeof b[k] === "object" && !Array.isArray(b[k]) ? merge(a[k] ?? {}, b[k]) : b[k];
  return a;
};
fs.writeFileSync(p, JSON.stringify(merge(cur, JSON.parse(json)), null, 2) + "\n");
