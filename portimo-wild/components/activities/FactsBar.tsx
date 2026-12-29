import { getTranslations } from "next-intl/server";
import type { Activity, Locale } from "@/content/types";
import { formatDuration, formatPrice } from "@/lib/format";

export async function FactsBar({ a, locale }: { a: Activity; locale: Locale }) {
  const t = await getTranslations("activities");
  const facts = [
    [t("facts.duration"), formatDuration(a.durationMin, locale)],
    [t("facts.group"), t("facts.groupMax", { n: a.groupMax })],
    [t("facts.level"), t(`difficulty.${a.difficulty}`)],
    [t("facts.age"), t("facts.ageFrom", { n: a.minAge })],
    [t("facts.season"), a.seasons.length > 1 ? t("allYear") : t(`seasons.${a.seasons[0]}`)],
    [t("facts.price"), t("facts.from", { price: formatPrice(a.price.adult, locale) })],
  ];
  return (
    <dl data-facts className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
      {facts.map(([k, v]) => (
        <div key={k}>
          <dt className="text-muted">{k}</dt>
          <dd className="text-xl font-semibold">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
