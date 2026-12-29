import { describe, it, expect } from "vitest";
import { photoList } from "@/content/photos";

// Network check: every Unsplash URL must resolve. Run with `npm run test:network`.
describe("photo URLs @network", () => {
  it.each(photoList.map((p) => [p.id, p.src]))("%s loads", async (_id, src) => {
    const r = await fetch(String(src).replace("w=2400", "w=64"), { method: "HEAD" });
    expect(r.status).toBe(200);
  }, 20_000);
});
