"use client";
import { useDeferredValue, useState } from "react";
import { useTranslations } from "next-intl";
import type { FaqGroup, FaqItem, Locale } from "@/content/types";
import { searchFaq } from "@/lib/faq-search";
import { Accordion } from "@/components/ui/Accordion";

export function FaqSearch({ items, groups, locale }: { items: FaqItem[]; groups: FaqGroup[]; locale: Locale }) {
  const t = useTranslations("faq");
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const hits = searchFaq(items, dq, locale);
  const visible = groups.map((g) => ({ g, list: hits.filter((f) => f.group === g) })).filter((x) => x.list.length);

  return (
    <div className="grid gap-16 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28">
          <label htmlFor="faq-q" className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("search")}</label>
          <input id="faq-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("placeholder")} className="mt-3 w-full border-b border-snow/25 bg-transparent py-3 text-lg outline-none placeholder:text-snow/30 focus:border-gold" />
          <nav aria-label={t("eyebrow")} className="mt-10 hidden lg:block">
            <ul className="space-y-3 text-sm">
              {visible.map(({ g }) => (
                <li key={g}><a href={`#g-${g}`} className="text-snow/70 transition-colors hover:text-gold-soft">{t(`groups.${g}`)}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
      <div className="space-y-20 lg:col-span-8 lg:col-start-5">
        {visible.length === 0 && <p role="status" className="text-lg text-mist">{t("none", { q: dq })}</p>}
        {visible.map(({ g, list }) => (
          <section key={g} id={`g-${g}`} className="scroll-mt-32">
            <h2 className="text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">{t(`groups.${g}`)}</h2>
            <div className="mt-6">
              <Accordion items={list.map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }))} itemProps={{ "data-faq-item": "" }} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
