import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/site.config";
import { Chat } from "@/components/brand/icons";

export async function WhatsAppButton() {
  const t = await getTranslations("footer");
  return (
    <a
      data-chat
      href={`https://wa.me/${siteConfig.whatsapp.replace(/\D/g, "")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("whatsapp")}
      className="fixed right-4 bottom-4 z-40 grid size-12 place-items-center rounded-full bg-ink text-bg shadow-lg transition-transform hover:scale-105 md:right-6 md:bottom-6"
    >
      <Chat size={24} strokeWidth={1.6} />
    </a>
  );
}
