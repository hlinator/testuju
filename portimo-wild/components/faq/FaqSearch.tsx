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
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <aside className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <label htmlFor="faq-q" className="font-semibold">{t("search")}</label>
          <input id="faq-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("placeholder")} className="field mt-2" />
          <nav aria-label={t("title")} className="mt-6 hidden lg:block">
            <ul >
              {visible.map(({ g }) => (
                <li key={g}><a href={`#g-${g}`} className="inline-block py-1 hover:underline hover:underline-offset-4">{t(`groups.${g}`)}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
      <div className="space-y-14 lg:col-span-8 ">
        {visible.length === 0 && <p role="status" className="text-lg text-muted">{t("none", { q: dq })}</p>}
        {visible.map(({ g, list }) => (
          <section key={g} id={`g-${g}`} className="scroll-mt-32">
            <h2 className="text-2xl">{t(`groups.${g}`)}</h2>
            <div className="mt-4">
              <Accordion items={list.map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }))} itemProps={{ "data-faq-item": "" }} />
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
