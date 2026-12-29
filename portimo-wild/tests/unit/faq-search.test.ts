import { describe, it, expect } from "vitest";
import { faq } from "@/content/faq";
import { searchFaq } from "@/lib/faq-search";
import type { FaqItem } from "@/content/types";

const l = (s: string) => ({ en: s, fi: s, de: s });
const fixture: FaqItem[] = [
  { id: "a", group: "weather", q: l("Was tun bei Kälte?"), a: l("Warm anziehen.") },
  { id: "b", group: "dogs", q: l("Hunde?"), a: l("Ja.") },
];

describe("searchFaq", () => {
  it("is case-insensitive over question and answer", () => {
    const r = searchFaq(faq, "DOG", "en");
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((f) => /dog/i.test(f.q.en + f.a.en))).toBe(true);
  });
  it("ignores diacritics", () => expect(searchFaq(fixture, "kalte", "de").map((f) => f.id)).toEqual(["a"]));
  it("returns everything for an empty or blank query", () => {
    expect(searchFaq(faq, "", "en")).toHaveLength(faq.length);
    expect(searchFaq(faq, "   ", "en")).toHaveLength(faq.length);
  });
});
