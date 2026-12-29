import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/site.config";

export const alt = "Outdoor activities in Lapland";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typographic OG card: night sky, aurora wash, gold wordmark. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80,
          background: "radial-gradient(80% 60% at 30% 10%, rgba(122,224,176,0.35), rgba(10,20,28,0) 70%), linear-gradient(180deg, #0b1a22 0%, #0a141c 100%)",
          color: "#f2efe8",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, color: "#c9a25a", textTransform: "uppercase" }}>Aavasaksa · Lapland · Finland</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 24 }}>
          <span style={{ fontSize: 120, letterSpacing: 6, textTransform: "uppercase" }}>{siteConfig.name.primary}</span>
          <span style={{ fontSize: 110, color: "#c9a25a", fontStyle: "italic" }}>{siteConfig.name.script}</span>
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 34, color: "#a9b4bd", maxWidth: 900 }}>{t("description")}</div>
      </div>
    ),
    size,
  );
}
