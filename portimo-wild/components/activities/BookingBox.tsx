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
      <aside className="sticky top-24 hidden rounded-sm bg-bg-2 p-7 lg:block">
        <p className="text-5xl font-semibold tracking-[-0.03em]">{price}</p>
        <p className="mt-2 text-muted">{t("perPerson")}</p>
        <p className="text-muted">{t("facts.child", { price: formatPrice(a.price.child, locale) })}</p>
        <Button href={href} variant="primary" className="mt-6 w-full">{t("bookThis")}</Button>
        <p className="mt-4 text-sm text-muted">{t("cancelNote")}</p>
      </aside>
      <StickyBar>
        <div>
          <p className="font-semibold tracking-[-0.02em] text-2xl leading-none">{price}</p>
          <p className="mt-1 text-sm text-muted">{t("perPerson")}</p>
        </div>
        <Button href={href} variant="primary">{t("book")}</Button>
      </StickyBar>
    </>
  );
}
