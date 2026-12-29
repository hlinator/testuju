import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/site.config";
import { Logo } from "@/components/brand/Logo";
import { NAV_ITEMS } from "./nav";

const PARTNERS = ["Lapland North", "Eco Trail", "Arctic Guides FI"];

export async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-snow/10 bg-bg-2">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 py-20 md:grid-cols-12 md:px-10">
        <div className="md:col-span-5">
          <Logo variant="compact" />
          <p className="mt-10 max-w-sm text-sm text-mist">{t("lead")}</p>
          <p className="mt-6 text-xs tracking-[0.18em] text-snow/60 uppercase">{t("season")}</p>
        </div>
        <nav aria-label={t("explore")} className="md:col-span-2">
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">{t("explore")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_ITEMS.map((i) => (
              <li key={i.key}>
                <Link href={i.href} className="text-snow/80 hover:text-snow">
                  {n(i.key)}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/faq" className="text-snow/80 hover:text-snow">
                {n("faq")}
              </Link>
            </li>
          </ul>
        </nav>
        <address className="not-italic md:col-span-3">
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">{t("visit")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm text-snow/80">
            <li>{siteConfig.address}</li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-snow">
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-snow">
                {siteConfig.phone}
              </a>
            </li>
          </ul>
        </address>
        <div className="md:col-span-2">
          <h2 className="text-[0.68rem] font-semibold tracking-[0.3em] text-gold uppercase">{t("follow")}</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li><a href={siteConfig.socials.instagram} className="text-snow/80 hover:text-snow" rel="noopener noreferrer" target="_blank">Instagram</a></li>
            <li><a href={siteConfig.socials.facebook} className="text-snow/80 hover:text-snow" rel="noopener noreferrer" target="_blank">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3 border-t border-snow/10 py-8">
          <span className="text-[0.68rem] tracking-[0.3em] text-mist uppercase">{t("partners")}</span>
          {PARTNERS.map((p) => (
            <span key={p} className="font-display text-sm text-snow/50 italic">
              {p}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-snow/10 py-8 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.name.primary} {siteConfig.name.script} ·{" "}
            <a href={siteConfig.parentUrl} className="hover:text-snow" target="_blank" rel="noopener noreferrer">
              {t("project", { parent: siteConfig.parent })}
            </a>
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/faq" className="hover:text-snow">{t("terms")}</Link></li>
            <li><Link href="/contact" className="hover:text-snow">{t("privacy")}</Link></li>
            <li><Link href="/credits" className="hover:text-snow">{t("credits")}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
