import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/site.config";
import { Chat } from "@/components/brand/icons";

export async function WhatsAppButton() {
  const t = await getTranslations("footer");
  return (
    <a
      href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full border border-gold/60 bg-bg/90 text-gold-soft transition-colors hover:bg-gold hover:text-night"
    >
      <Chat size={22} />
    </a>
  );
}
