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
      <PageHeader title={t("title")} lead={t("lead")} />
      <div className="wrap grid gap-x-16 gap-y-14 pb-[clamp(4rem,8vw,7.5rem)] lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="lg:col-span-5">
          <h2 className="text-2xl">{t("details")}</h2>
          <dl className="mt-4 border-b border-ink/20">
            {[
              [t("form.email"), <a key="e" href={`mailto:${siteConfig.email}`} className="link">{siteConfig.email}</a>],
              [t("phone"), <a key="p" href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="link">{siteConfig.phone}</a>],
              [t("whatsapp"), <a key="w" href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="link">{siteConfig.whatsapp}</a>],
              [t("address"), siteConfig.address],
              [t("hoursLabel"), t("hours")],
            ].map(([k, v]) => (
              <div key={String(k)} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-ink/20 py-3">
                <dt className="text-muted">{k}</dt>
                <dd className="min-w-0 break-words">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
      <section className="bg-bg-2">
        <div className="wrap section-y grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <h2 className="title-md">{t("gettingHere")}</h2>
            <dl className="mt-6 border-b border-ink/20">
              {routes.map((r) => (
                <div key={r.from} className="border-t border-ink/20 py-4">
                  <dt className="text-lg font-semibold">{r.from}</dt>
                  <dd className="text-muted">{r.how}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <MapEmbed
              src={embedUrl(locale)}
              title={m("title")}
              showLabel={m("show")}
              note={m("note")}
              preview={(["winter", "summer"] as const).map((s) => {
                const p = photo(s === "winter" ? "forest-aerial" : "river-aerial");
                return <Image key={s} data-variant={s} src={p.src} alt="" fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />;
              })}
            />
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <span className="text-muted tabular-nums">{coordsLabel}</span>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="link">{m("directions")}</a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="link">{m("open")}</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
