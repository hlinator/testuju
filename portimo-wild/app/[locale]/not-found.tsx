import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");
  return (
    <main className="wrap flex min-h-[85svh] flex-col justify-center pt-32 pb-24">
      <div className="relative">
        <h1 className="title-lg max-w-[16ch]">{t("title")}</h1>
        <p className="mt-6 max-w-md text-lg text-muted">{t("text")}</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/" variant="primary">{t("home")}</Button>
          <Button href="/activities">{t("activities")}</Button>
        </div>
      </div>
    </main>
  );
}
