import { getLocale, getTranslations } from "next-intl/server";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { Link } from "@/i18n/navigation";
import { LocationPhoto } from "@/components/ui/LocationPhoto";

export async function Company() {
  const t = await getTranslations("home.company");
  const locale = (await getLocale()) as Locale;
  return (
    <section data-section="company" className="wrap section-y grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
      <LocationPhoto
        locale={locale}
        variants={[{ season: "winter", photo: photo("icefish-3") }, { season: "summer", photo: photo("bbq-2") }]}
        aspect="aspect-[4/3] lg:aspect-[4/5]"
        sizes="(min-width: 1024px) 46vw, 92vw"
      />
      <div>
        <h2 className="title-lg">{t("title")}</h2>
        <p className="mt-6 max-w-[52ch] text-lg">{t("text")}</p>
        <ul className="mt-8 max-w-[52ch] border-b border-ink/20">
          {(t.raw("facts") as string[]).map((f) => (
            <li key={f} className="border-t border-ink/20 py-3">{f}</li>
          ))}
        </ul>
        <Link href="/about" className="link mt-6 inline-block py-1">{t("more")}</Link>
      </div>
    </section>
  );
}
