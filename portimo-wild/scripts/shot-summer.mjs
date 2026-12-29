import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: +process.argv[3] || 1440, height: +process.argv[4] || 900 } });
await p.addInitScript(() => localStorage.setItem("pw-season", "summer"));
await p.goto(process.argv[2], { waitUntil: "load", timeout: 120000 });
await p.waitForTimeout(4000);
await p.screenshot({ path: process.argv[5] });
await b.close();
