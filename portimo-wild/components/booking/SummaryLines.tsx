"use client";
import { useTranslations } from "next-intl";
import type { Locale } from "@/content/types";
import { quote, type AddOn } from "@/lib/pricing";
import { formatPrice } from "@/lib/format";

export function SummaryLines({ q, locale }: { q: ReturnType<typeof quote>; locale: Locale }) {
  const t = useTranslations("book");
  const label = (k: string) => (k === "adults" || k === "children" ? t(`summary.line.${k}`) : t(`guests.addon.${k as AddOn}`));
  return (
    <table className="mt-10 w-full max-w-xl text-left">
      <tbody>
        {q.lines.map((l) => (
          <tr key={l.key} className="border-b border-ink/20">
            <th scope="row" className="py-4 font-normal">{label(l.key)} <span className="text-muted">× {l.qty}</span></th>
            <td className="py-4 text-right tabular-nums">{formatPrice(l.amount, locale)}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <th scope="row" className="pt-6 text-lg font-semibold">{t("summary.total")}</th>
          <td data-total className="font-semibold tracking-[-0.02em] pt-6 text-right text-4xl">{formatPrice(q.total, locale)}</td>
        </tr>
      </tfoot>
    </table>
  );
}
