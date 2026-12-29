"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

/** Last-resort boundary: an unexpected render error shows a way out instead of a blank screen. */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("error");
  useEffect(() => console.error(error), [error]);
  return (
    <main className="wrap flex min-h-[85svh] flex-col justify-center pt-32 pb-24">
      <h1 className="title-lg max-w-[16ch]">{t("title")}</h1>
      <p className="mt-6 max-w-md text-lg text-muted">{t("text")}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          {t("retry")}
        </button>
        <Button href="/">{t("home")}</Button>
      </div>
    </main>
  );
}
