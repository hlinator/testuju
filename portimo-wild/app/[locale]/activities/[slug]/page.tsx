import Image from "next/image";
import type { Metadata } from "next";
import { pageMetadata, jsonLd, localizedUrl } from "@/lib/seo";
import { siteConfig, brandName } from "@/site.config";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { activities, getActivity } from "@/content/activities";
import { photo } from "@/content/photos";
import { routing } from "@/i18n/routing";
import type { Activity, Locale, PhotoId } from "@/content/types";
import { FactsBar } from "@/components/activities/FactsBar";
import { Itinerary } from "@/components/activities/Itinerary";
import { BookingBox } from "@/components/activities/BookingBox";
import { ActivityTile } from "@/components/activities/ActivityTile";
import { LocationPhoto, type LocationVariant } from "@/components/ui/LocationPhoto";
import { coordsLabelFor, directionsUrlFor, mapsUrlFor } from "@/lib/maps";

export const dynamicParams = false;

/** Landscape stand-in for a map: river spots get the river, the rest the forest; all-year follows the season. */
function meetingVariants(a: Activity): LocationVariant[] {
  const river = a.meetingPoint.name.toLowerCase().includes("river");
  const unused = (...ids: PhotoId[]) => photo(ids.find((id) => !a.images.includes(id)) ?? ids[0]);
  const winter = { season: "winter" as const, photo: river ? unused("river-winter", "forest-aerial") : unused("forest-aerial", "season-winter") };
  const summer = { season: "summer" as const, photo: river ? unused("river-aerial", "lupines") : unused("hike-2", "river-aerial"), position: "object-[50%_70%]" };
  if (a.seasons.length > 1) return [winter, summer];
  return [{ ...(a.seasons[0] === "winter" ? winter : summer), season: "all" }];
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => activities.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/activities/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = getActivity(slug);
  if (!a) return {};
  return pageMetadata({ locale: locale as Locale, path: `/activities/${slug}`, title: a.title[locale as Locale], description: a.short[locale as Locale] });
}

export default async function ActivityPage({ params }: PageProps<"/[locale]/activities/[slug]">) {
  const { locale: l, slug } = await params;
  setRequestLocale(l);
  const locale = l as Locale;
  const a = getActivity(slug);
  if (!a) notFound();
  const t = await getTranslations("activities");
  const c = await getTranslations("contact.map");
  const hero = photo(a.images[0]);
  const [img2, img3] = a.images.slice(1).map(photo);
  const related = activities.filter((x) => x.slug !== a.slug && x.seasons.some((s) => a.seasons.includes(s))).slice(0, 3);

  const ld = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: a.title[locale],
    description: a.short[locale],
    url: localizedUrl(locale, `/activities/${a.slug}`),
    image: hero.src,
    touristType: a.familyFriendly ? ["Families", "Nature lovers"] : ["Nature lovers"],
    itinerary: { "@type": "Place", name: a.meetingPoint.name, geo: { "@type": "GeoCoordinates", latitude: a.meetingPoint.lat, longitude: a.meetingPoint.lon } },
    provider: { "@type": "LocalBusiness", name: brandName, url: siteConfig.url },
    offers: { "@type": "Offer", price: a.price.adult, priceCurrency: "EUR", availability: "https://schema.org/InStock", url: localizedUrl(locale, `/book?activity=${a.slug}`) },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <header className="wrap grid gap-x-10 gap-y-5 pt-28 md:pt-36 lg:grid-cols-12 lg:items-end">
        <h1 className="title-lg lg:col-span-7">{a.title[locale]}</h1>
        <p className="max-w-[46ch] text-lg text-muted lg:col-span-5 lg:pb-1.5">{a.short[locale]}</p>
      </header>
      <div className="wrap mt-8 md:mt-12">
        <div className="relative aspect-[4/3] max-h-[76svh] w-full overflow-hidden rounded-sm md:aspect-[2/1]">
          <ViewTransition name={`activity-${a.slug}`} share="morph" default="none">
            <Image src={hero.src} alt={hero.alt[locale]} fill priority sizes="(min-width: 1360px) 1264px, 92vw" className="object-cover" />
          </ViewTransition>
        </div>
        <div className="mt-8 border-b border-ink/20 pb-8">
          <FactsBar a={a} locale={locale} />
        </div>
      </div>

      <div className="wrap grid gap-x-16 pt-12 pb-[clamp(4rem,8vw,7.5rem)] md:pt-16 lg:grid-cols-12">
        <div className="space-y-16 lg:col-span-8 lg:space-y-20">
          <div className="max-w-[62ch] space-y-5 text-lg">
            {a.long[locale].map((p, i) => (
              <p key={i} className={i === 0 ? "text-2xl leading-snug" : ""}>{p}</p>
            ))}
          </div>

          <section>
            <h2 className="title-md">{t("itinerary")}</h2>
            <div className="mt-6"><Itinerary steps={a.itinerary[locale]} /></div>
          </section>

          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {(["includes", "bring"] as const).map((k) => (
              <section key={k}>
                <h2 className="text-2xl">{t(k)}</h2>
                <ul className="mt-4 border-b border-ink/20">
                  {a[k][locale].map((x) => <li key={x} className="border-t border-ink/20 py-2.5">{x}</li>)}
                </ul>
              </section>
            ))}
          </div>

          {img2 && (
            <div className={`grid gap-4 ${img3 ? "sm:grid-cols-2" : ""}`}>
              {[img2, img3].filter((p) => !!p).map((p) => (
                <div key={p.id} className="relative aspect-[4/3] overflow-hidden rounded-sm sm:aspect-[4/5]">
                  <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}

          <section data-meeting>
            <h2 className="title-md">{t("meeting")}</h2>
            <LocationPhoto locale={locale} variants={meetingVariants(a)} aspect="aspect-[16/9]" sizes="(min-width: 1024px) 60vw, 92vw" className="mt-6" />
            <p className="mt-5 text-xl font-semibold">{a.meetingPoint.name}</p>
            <p className="mt-1 flex flex-wrap gap-x-6 gap-y-2">
              <span className="text-muted tabular-nums">{coordsLabelFor(a.meetingPoint)}</span>
              <a href={directionsUrlFor(a.meetingPoint)} target="_blank" rel="noopener noreferrer" className="link">{c("directions")}</a>
              <a href={mapsUrlFor(a.meetingPoint)} target="_blank" rel="noopener noreferrer" className="link">{c("open")}</a>
            </p>
          </section>
        </div>
        <div className="lg:col-span-4">
          <BookingBox a={a} locale={locale} />
        </div>
      </div>

      <section className="bg-bg-2">
        <div className="wrap section-y">
          <h2 className="title-md">{t("related")}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="sm:last:hidden lg:last:block"><ActivityTile a={r} /></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
