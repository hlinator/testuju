import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig, brandName } from "@/site.config";
import { Logo } from "@/components/brand/Logo";
import { NAV_ITEMS, SEASON_ITEMS } from "./nav";

export async function Footer() {
  const t = await getTranslations("footer");
  const n = await getTranslations("nav");
  const c = await getTranslations("contact");
  const socials = Object.entries(siteConfig.socials).filter(([, url]) => url);
  const li = "inline-block py-1 hover:underline hover:underline-offset-4";
  return (
    <footer className="bg-bg-2">
      <div className="wrap grid gap-x-10 gap-y-12 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12">
        <div className="sm:col-span-2 lg:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-muted">{t("lead")}</p>
        </div>
        <nav aria-label={t("explore")} className="lg:col-span-3">
          <h2 className="font-semibold tracking-normal">{t("explore")}</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-6">
            {[...SEASON_ITEMS, ...NAV_ITEMS].map((i) => (
              <li key={i.key}><Link href={i.href} className={li}>{n(i.key)}</Link></li>
            ))}
          </ul>
        </nav>
        <address className="not-italic lg:col-span-4">
          <h2 className="font-semibold tracking-normal">{t("visit")}</h2>
          <ul className="mt-3">
            <li className="py-1">{siteConfig.address}</li>
            <li><a href={`mailto:${siteConfig.email}`} className={li}>{siteConfig.email}</a></li>
            <li><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className={li}>{siteConfig.phone}</a></li>
            <li className="py-1 text-muted">{c("hours")}</li>
            {socials.map(([name, url]) => (
              <li key={name}><a href={url} className={`${li} capitalize`} target="_blank" rel="noopener noreferrer">{name}</a></li>
            ))}
          </ul>
        </address>
      </div>
      <div className="wrap flex flex-col gap-3 pt-4 pr-24 pb-10 text-sm text-muted md:flex-row md:justify-between">
        <p>
          © {new Date().getFullYear()} {brandName}.{" "}
          <a href={siteConfig.parentUrl} className="link" target="_blank" rel="noopener noreferrer">{t("project", { parent: siteConfig.parent })}</a>
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><Link href="/faq#g-booking" className="hover:underline">{t("terms")}</Link></li>
          <li><Link href="/credits" className="hover:underline">{t("credits")}</Link></li>
        </ul>
      </div>
    </footer>
  );
}
