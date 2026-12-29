import { describe, it, expect } from "vitest";
import en from "@/messages/en.json";
import fi from "@/messages/fi.json";
import de from "@/messages/de.json";
import { activities } from "@/content/activities";
import { faq } from "@/content/faq";
import { team } from "@/content/team";
import { reviews } from "@/content/reviews";
import { photoList } from "@/content/photos";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
function flatten(o: Json, p = "", out: Record<string, string> = {}): Record<string, string> {
  if (o !== null && typeof o === "object") for (const [k, v] of Object.entries(o)) flatten(v as Json, p ? `${p}.${k}` : k, out);
  else out[p] = String(o);
  return out;
}

/** Same in every language: names, numbers, codes and loanwords. */
const ALLOW = /^(Aavasaksa|Portimo Wild|Tornio|Ylitornio|Tornio \/ Haparanda|\{h\} h \{m\} min|Kiitos!|Email|E-Mail|WhatsApp|Lapland|November – April|[\d\s°%–−+.,:h/a-z-]{0,14})$/i;
const untranslated = (enV: string, other: string) => enV.length > 12 && enV === other && !ALLOW.test(enV);

describe("messages parity", () => {
  const E = flatten(en as Json);
  for (const [name, loc] of [["fi", fi], ["de", de]] as const) {
    const L = flatten(loc as Json);
    it(`${name} has exactly the English keys`, () => expect(Object.keys(L).sort()).toEqual(Object.keys(E).sort()));
    it(`${name} has no untranslated copies`, () => expect(Object.keys(E).filter((k) => untranslated(E[k], L[k] ?? ""))).toEqual([]));
  }
});

describe("content parity", () => {
  const fields: [string, { en: unknown; fi: unknown; de: unknown }][] = [
    ...activities.flatMap((a) => (["title", "short", "long", "includes", "bring", "itinerary"] as const).map((k) => [`activity:${a.slug}.${k}`, a[k]] as [string, typeof a.title])),
    ...faq.flatMap((f) => [[`faq:${f.id}.q`, f.q], [`faq:${f.id}.a`, f.a]] as [string, typeof f.q][]),
    ...team.flatMap((m) => [[`team:${m.name}.role`, m.role], [`team:${m.name}.bio`, m.bio]] as [string, typeof m.role][]),
    ...reviews.map((r) => [`review:${r.name}`, r.text] as [string, typeof r.text]),
    ...photoList.map((p) => [`photo:${p.id}.alt`, p.alt] as [string, typeof p.alt]),
  ];
  for (const lang of ["fi", "de"] as const) {
    it(`every content field has a real ${lang} translation`, () => {
      const bad = fields.filter(([, v]) => {
        const e = JSON.stringify(v.en), o = JSON.stringify(v[lang]);
        return !o || o === '""' || o === "[]" || (e === o && !ALLOW.test(String(v.en)));
      }).map(([k]) => k);
      expect(bad).toEqual([]);
    });
  }
});
