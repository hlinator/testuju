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
import { ActivityCard } from "@/components/home/ActivityCard";
import { LocationPhoto, mapLinkClass, type LocationVariant } from "@/components/ui/LocationPhoto";
import { coordsLabelFor, directionsUrlFor, mapsUrlFor } from "@/lib/maps";
import { FramedImage } from "@/components/ui/FramedImage";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { iconMap } from "@/components/brand/icons";

export const dynamicParams = false;

/** Landscape stand-in for a map: river spots get the river, the rest the forest; all-year follows the season. */
function meetingVariants(a: Activity): LocationVariant[] {
  const river = a.meetingPoint.name.toLowerCase().includes("river");
  const unused = (...ids: PhotoId[]) => photo(ids.find((id) => !a.images.includes(id)) ?? ids[0]);
  const winter = { season: "winter" as const, photo: river ? unused("river-winter", "forest-aerial") : unused("forest-aerial", "season-winter") };
  const summer = { season: "summer" as const, photo: river ? unused("river-aerial", "season-summer") : unused("hike-2", "river-aerial"), position: "object-[50%_70%]" };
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
  const rail = await getTranslations("home.rail");
  const Icon = iconMap[a.icon];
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
      <header className="mx-auto grid max-w-[1440px] items-end gap-12 px-5 pt-36 md:grid-cols-12 md:px-10 md:pt-44">
        <Reveal className="md:col-span-6">
          <p className="flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">
            <Icon size={28} draw className="text-snow" />
            {a.seasons.map((s) => t(`seasons.${s}`)).join(" · ")}
          </p>
          <h1 className="font-display mt-6 text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02]">
            <SplitText text={a.title[locale]} />
          </h1>
          <p className="mt-8 max-w-lg text-lg text-mist">{a.short[locale]}</p>
        </Reveal>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] md:col-span-5 md:col-start-8">
          <ViewTransition name={`activity-${a.slug}`} share="morph" default="none">
            <Image src={hero.src} alt={hero.alt[locale]} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </ViewTransition>
        </div>
      </header>

      <div className="mx-auto max-w-[1440px] px-5 pt-20 md:px-10">
        <FactsBar a={a} locale={locale} />
      </div>

      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 py-24 md:px-10 lg:grid-cols-12 lg:py-32">
        <div className="space-y-24 lg:col-span-7">
          <Reveal className="space-y-6 text-lg leading-relaxed text-snow/90">
            {a.long[locale].map((p, i) => (
              <p key={i} className={i === 0 ? "font-display text-2xl leading-snug text-snow" : ""}>{p}</p>
            ))}
          </Reveal>

          <section>
            <h2 className="font-display text-3xl">{t("itinerary")}</h2>
            <div className="mt-10">
              <Itinerary steps={a.itinerary[locale]} />
            </div>
          </section>

          <div className="grid gap-12 sm:grid-cols-2">
            {(["includes", "bring"] as const).map((k) => (
              <Reveal as="section" key={k}>
                <h2 className="text-[0.7rem] font-medium tracking-[0.3em] text-gold uppercase">{t(k)}</h2>
                <ul className="mt-6 space-y-3">
                  {a[k][locale].map((x) => (
                    <li key={x} className="flex gap-3 text-snow/90">
                      <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-gold" />
                      {x}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          {img2 && (
            <div className="grid grid-cols-5 gap-6">
              <FramedImage photo={img2} locale={locale} className="col-span-3" aspect="aspect-[4/5]" sizes="30vw" />
              {img3 && <FramedImage photo={img3} locale={locale} className="col-span-2 mt-24" aspect="aspect-[3/4]" sizes="20vw" />}
            </div>
          )}

          <section data-meeting>
            <h2 className="font-display text-3xl">{t("meeting")}</h2>
            <Reveal className="mt-8 max-w-xl">
              <LocationPhoto
                locale={locale}
                variants={meetingVariants(a)}
                label={a.meetingPoint.name}
                coords={coordsLabelFor(a.meetingPoint)}
                aspect="aspect-[16/10]"
                sizes="(min-width: 768px) 36rem, 100vw"
              />
              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
                <a href={directionsUrlFor(a.meetingPoint)} target="_blank" rel="noopener noreferrer" className={mapLinkClass}>
                  {c("directions")} <span aria-hidden>↗</span>
                </a>
                <a href={mapsUrlFor(a.meetingPoint)} target="_blank" rel="noopener noreferrer" className={mapLinkClass}>
                  {c("open")} <span aria-hidden>↗</span>
                </a>
              </div>
            </Reveal>
          </section>
        </div>
        <div className="lg:col-span-4 lg:col-start-9">
          <BookingBox a={a} locale={locale} />
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 pb-40 md:px-10">
        <h2 className="font-display text-3xl">{t("related")}</h2>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r) => (
            <li key={r.slug}>
              <ActivityCard a={r} locale={locale} fromLabel={rail("from")} />
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
