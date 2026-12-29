import type { Metadata } from "next";
import type { Locale } from "@/content/types";
import { pageMetadata, jsonLd, localizedUrl } from "@/lib/seo";
import { brandName } from "@/site.config";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { siteConfig } from "@/site.config";
import Image from "next/image";
import { photo } from "@/content/photos";
import { coordsLabel, directionsUrl, embedUrl, mapsUrl } from "@/lib/maps";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Reveal } from "@/components/motion/Reveal";

export async function generateMetadata({ params }: PageProps<"/[locale]/contact">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact.meta" });
  return pageMetadata({ locale: locale as Locale, path: "/contact", title: t("title"), description: t("description") });
}

export default async function ContactPage({ params }: PageProps<"/[locale]/contact">) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const m = await getTranslations("contact.map");
  const routes = t.raw("routes") as { from: string; how: string }[];
  const dt = "text-[0.66rem] tracking-[0.24em] text-mist uppercase";
  const { postal } = siteConfig;
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: brandName,
    url: localizedUrl(locale as Locale, "/"),
    email: siteConfig.email,
    telephone: siteConfig.phone.replace(/\s/g, ""),
    address: { "@type": "PostalAddress", streetAddress: postal.street, postalCode: postal.code, addressLocality: postal.city, addressRegion: postal.region, addressCountry: postal.country },
    geo: { "@type": "GeoCoordinates", latitude: siteConfig.coords.lat, longitude: siteConfig.coords.lon },
    openingHours: "Mo-Su 08:00-20:00",
    parentOrganization: { "@type": "Organization", name: siteConfig.parent, url: siteConfig.parentUrl },
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(ld)} />
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} />
      <div className="mx-auto grid max-w-[1440px] gap-20 px-5 pb-32 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="font-display text-2xl">{t("details")}</h2>
          <dl className="mt-8 space-y-6">
            <div><dt className={dt}>Email</dt><dd className="mt-1"><a href={`mailto:${siteConfig.email}`} className="hover:text-gold-soft">{siteConfig.email}</a></dd></div>
            <div><dt className={dt}>{t("phone")}</dt><dd className="mt-1"><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold-soft">{siteConfig.phone}</a></dd></div>
            <div><dt className={dt}>{t("whatsapp")}</dt><dd className="mt-1"><a href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-gold-soft">{siteConfig.whatsapp}</a></dd></div>
            <div><dt className={dt}>{t("address")}</dt><dd className="mt-1">{siteConfig.address}</dd></div>
          </dl>
          <p className="mt-6 text-sm text-mist">{t("hours")}</p>
        </aside>
      </div>
      <section className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 pb-40 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-tight">{t("gettingHere")}</h2>
          <ul className="mt-10 divide-y divide-snow/10 border-y border-snow/10">
            {routes.map((r) => (
              <li key={r.from} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-5">
                <span className="font-display text-xl">{r.from}</span>
                <span className="text-mist">{r.how}</span>
              </li>
            ))}
          </ul>
        </div>
        <Reveal className="lg:col-span-6 lg:col-start-7">
          <MapEmbed
            src={embedUrl(locale)}
            title={m("title")}
            showLabel={m("show")}
            note={m("note")}
            preview={(["winter", "summer"] as const).map((s) => {
              const p = photo(s === "winter" ? "forest-aerial" : "river-aerial");
              return <Image key={s} data-variant={s} src={p.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />;
            })}
          />
          <div className="mt-5 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[0.7rem] tracking-[0.2em] uppercase">
            <span className="text-mist tabular-nums">{coordsLabel}</span>
            <span className="flex flex-wrap gap-x-6 gap-y-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="border-b border-gold/50 pb-1 text-gold-soft transition-colors hover:border-gold-soft hover:text-snow">
                {m("directions")} <span aria-hidden>↗</span>
              </a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="border-b border-snow/20 pb-1 text-snow/80 transition-colors hover:border-snow hover:text-snow">
                {m("open")} <span aria-hidden>↗</span>
              </a>
            </span>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
