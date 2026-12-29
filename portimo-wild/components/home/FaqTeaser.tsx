import { getLocale, getTranslations } from "next-intl/server";
import { faq } from "@/content/faq";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { Accordion } from "@/components/ui/Accordion";

const TEASER = ["clothing-winter", "dogs-which", "aurora-when", "cancel"];

export async function FaqTeaser() {
  const t = await getTranslations("home.faq");
  const locale = (await getLocale()) as Locale;
  const items = TEASER.map((id) => faq.find((f) => f.id === id)!).map((f) => ({ id: f.id, q: f.q[locale], a: f.a[locale] }));
  return (
    <section data-section="faq" className="wrap section-y grid gap-x-10 gap-y-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <h2 className="title-md">{t("title")}</h2>
        <Link href="/faq" className="link mt-4 inline-block py-1">{t("more")}</Link>
      </div>
      <div className="lg:col-span-8">
        <Accordion items={items} />
      </div>
    </section>
  );
}
