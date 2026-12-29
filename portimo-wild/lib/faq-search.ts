import type { FaqItem, Locale } from "@/content/types";

const fold = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

/** Case- and diacritic-insensitive substring search over question + answer. */
export function searchFaq(items: FaqItem[], query: string, locale: Locale): FaqItem[] {
  const q = fold(query.trim());
  if (!q) return items;
  return items.filter((f) => fold(`${f.q[locale]} ${f.a[locale]}`).includes(q));
}
