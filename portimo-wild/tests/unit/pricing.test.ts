import { describe, it, expect } from "vitest";
import { getActivity } from "@/content/activities";
import { quote, ADDON_PRICES } from "@/lib/pricing";

const nl = getActivity("northern-lights-hunt")!;

describe("quote", () => {
  it("prices guests and add-ons", () => {
    const q = quote(nl, { adults: 2, children: 1 }, ["gear", "transfer"]);
    expect(q.total).toBe(368);
    expect(q.lines.reduce((s, l) => s + l.amount, 0)).toBe(368);
  });
  it("dog joins for free", () => {
    expect(ADDON_PRICES.dog).toBe(0);
    expect(quote(nl, { adults: 1, children: 0 }, ["dog"]).total).toBe(109);
  });
  it("omits the children line when there are none", () => {
    expect(quote(nl, { adults: 1, children: 0 }, []).lines).toHaveLength(1);
  });
});
