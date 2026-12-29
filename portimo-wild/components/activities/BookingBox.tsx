import { getTranslations } from "next-intl/server";
import type { Activity, Locale } from "@/content/types";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { StickyBar } from "./StickyBar";

export async function BookingBox({ a, locale }: { a: Activity; locale: Locale }) {
  const t = await getTranslations("activities");
  const href = { pathname: "/book", query: { activity: a.slug } } as const;
  const price = formatPrice(a.price.adult, locale);
  return (
    <>
      <aside className="sticky top-28 hidden border border-snow/10 p-8 lg:block">
        <p className="text-[0.64rem] tracking-[0.28em] text-mist uppercase">{t("facts.price")}</p>
        <p className="font-display mt-2 text-5xl">{price}</p>
        <p className="mt-1 text-sm text-mist">
          {t("perPerson")} · {t("facts.child", { price: formatPrice(a.price.child, locale) })}
        </p>
        <Button href={href} variant="gold-solid" className="mt-8 w-full justify-center">
          {t("bookThis")}
        </Button>
      </aside>
      <StickyBar>
        <div>
          <p className="font-display text-2xl leading-none">{price}</p>
          <p className="mt-1 text-xs text-mist">{t("perPerson")}</p>
        </div>
        <Button href={href} variant="gold-solid">{t("book")}</Button>
      </StickyBar>
    </>
  );
}
