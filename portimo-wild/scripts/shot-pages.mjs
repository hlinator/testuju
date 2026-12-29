// usage: node scripts/shot-pages.mjs <url> <outPrefix> [width] [height] [season]
import { chromium } from "@playwright/test";
const [url, out, w = "1440", h = "900", season] = process.argv.slice(2);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +w, height: +h } });
if (season) await p.addInitScript((s) => localStorage.setItem("pw-season", s), season);
p.on("pageerror", (e) => console.log("pageerror:", String(e).slice(0, 300)));
p.on("console", (m) => m.type() === "error" && console.log("console:", m.text().slice(0, 300)));
await p.goto(url, { waitUntil: "load", timeout: 120000 });
await p.waitForTimeout(2500);
const total = await p.evaluate(() => document.documentElement.scrollHeight);
let i = 0;
for (let y = 0; y < total; y += +h) {
  await p.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
  await p.waitForTimeout(1400);
  await p.screenshot({ path: `${out}-${String(i++).padStart(2, "0")}.png` });
}
console.log("pages", i, "height", total);
await b.close();
