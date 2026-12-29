import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { brandName } from "@/site.config";

export const alt = brandName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The hill at blue hour with the low sun: same mark as the logo, drawn large. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero.winter" });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#12243a", color: "#f1f6fa" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
          <circle cx="930" cy="330" r="110" fill="#f7e6ae" />
          <path d="M300 630C520 610 640 400 770 400c90 0 130 70 220 95s140 60 210 70v65z" fill="#0a1626" />
        </svg>
        <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>{brandName}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05, letterSpacing: -3 }}>
          <span>{t("title")}</span>
          <span>{t("second")}</span>
        </div>
      </div>
    ),
    size,
  );
}
