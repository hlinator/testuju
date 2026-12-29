"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

/** Last-resort boundary: an unexpected render error shows a way out instead of a blank screen. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  useEffect(() => console.error(error), [error]);
  return (
    <main className="mx-auto flex min-h-[80svh] max-w-[1440px] flex-col justify-center px-5 pt-32 pb-24 md:px-10">
      <h1 className="font-display max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)] leading-[1.05]">{t("title")}</h1>
      <p className="mt-6 max-w-md text-lg text-mist">{t("text")}</p>
      <div className="mt-10 flex flex-wrap items-center gap-6">
        <button type="button" onClick={reset} className="border border-gold px-6 py-3 text-[0.72rem] font-medium tracking-[0.24em] text-gold-soft uppercase hover:bg-gold hover:text-night">
          {t("retry")}
        </button>
        <Button href="/" variant="ghost">{t("home")}</Button>
      </div>
    </main>
  );
}
