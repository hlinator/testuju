// usage: node scripts/longtasks.mjs <url> — scrolls the page and reports long tasks (>50 ms) after load
import { chromium } from "@playwright/test";
const b = await chromium.launch({ args: process.env.NOGL ? ["--disable-webgl", "--disable-3d-apis"] : [] }); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto(process.argv[2], { waitUntil: "networkidle", timeout: 120000 });
await p.waitForTimeout(3000);
await p.evaluate(() => { window.__lt = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lt.push(Math.round(e.duration)))).observe({ type: "longtask" }); });
for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 260); await p.waitForTimeout(60); }
await p.waitForTimeout(1500);
console.log("long tasks during scroll (ms):", JSON.stringify(await p.evaluate(() => window.__lt)));
await b.close();
