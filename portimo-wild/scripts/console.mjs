import { chromium } from "@playwright/test";
const b = await chromium.launch(); const p = await b.newPage();
p.on("console", (m) => (m.type() === "error" || m.type() === "warning") && console.log(m.type(), m.text().slice(0, 400)));
p.on("pageerror", (e) => console.log("pageerror", String(e).slice(0, 400)));
await p.goto(process.argv[2], { waitUntil: "load" }); await p.waitForTimeout(3000); await b.close();
