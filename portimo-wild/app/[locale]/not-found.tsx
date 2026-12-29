import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Snowshoe } from "@/components/brand/icons";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main className="relative mx-auto flex min-h-[90svh] max-w-[1440px] flex-col justify-center overflow-hidden px-5 pt-32 pb-24 md:px-10">
      <svg aria-hidden viewBox="0 0 800 200" className="absolute top-1/2 right-0 -z-0 w-[70vw] max-w-[900px] -translate-y-1/2 text-gold/40" fill="none">
        <path d="M0 150 C 120 150, 160 60, 280 80 S 420 170, 520 120 S 640 30, 700 60" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" className="trail-lost" />
        <circle cx="700" cy="60" r="5" fill="currentColor" />
        <text x="712" y="52" className="fill-snow/50 font-display text-[22px] italic">?</text>
      </svg>
      <div className="relative">
        <Snowshoe size={44} draw className="is-drawn text-snow" />
        <h1 className="font-display mt-8 max-w-3xl text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.02]">{t("title")}</h1>
        <p className="mt-6 max-w-md text-lg text-mist">{t("text")}</p>
        <div className="mt-10 flex flex-wrap gap-6">
          <Button href="/" variant="gold-solid">{t("home")}</Button>
          <Button href="/activities" variant="ghost">{t("activities")}</Button>
        </div>
      </div>
    </main>
  );
}
