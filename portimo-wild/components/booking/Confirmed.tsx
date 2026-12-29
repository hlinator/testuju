"use client";
import { dateLocale } from "@/lib/format";
import { useMemo } from "react";
import { parseConfirmation } from "@/lib/confirmation";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/content/types";
import { quote } from "@/lib/pricing";
import { buildIcs, helsinkiToUtc } from "@/lib/ics";
import { Button } from "@/components/ui/Button";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { SummaryLines } from "./SummaryLines";
import { useStoredDetails } from "./DetailsForm";
import { StarBurst } from "./StarBurst";

/** Reads the (non-personal) booking from the URL; the reference is shown, not re-validated against a server — this is a demo. */
export function Confirmed() {
  const t = useTranslations("book.confirmed");
  const locale = useLocale() as Locale;
  const sp = useSearchParams();
  // sessionStorage: kept for this tab only, gone when the tab closes; never sent anywhere.
  const { email } = useStoredDetails();

  const b = useMemo(() => {
    const c = parseConfirmation(new URLSearchParams(sp.toString()));
    return c ? { ref: c.ref, a: c.activity, date: c.date, time: c.time, q: quote(c.activity, c, c.addOns) } : null;
  }, [sp]);

  if (!b) {
    return (
      <div className="py-24">
        <p className="text-lg">{t("missing")}</p>
        <div className="mt-8"><Button href="/book">{t("start")}</Button></div>
      </div>
    );
  }

  const download = () => {
    const ics = buildIcs({ ref: b.ref, title: b.a.title[locale], start: helsinkiToUtc(b.date, b.time), durationMin: b.a.durationMin, location: `${b.a.meetingPoint.name}, Finland` });
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = Object.assign(document.createElement("a"), { href: url, download: `${b.ref}.ics` });
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  const when = new Intl.DateTimeFormat(dateLocale(locale), { dateStyle: "full", timeZone: "UTC" }).format(new Date(`${b.date}T00:00:00Z`));

  return (
    <div className="relative isolate">
      <StarBurst />
      <p className="flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">
        <span aria-hidden className="h-px w-8 bg-current opacity-60" />
        {t("eyebrow")}
      </p>
      <Reveal>
        <h1 className="font-display mt-6 text-[clamp(2.8rem,7vw,6rem)] leading-[1]">
          <SplitText text={t("title")} />
          <span className="font-script text-gold-soft mt-2 block pl-[0.3em] text-[0.8em]">{t("script")}</span>
        </h1>
      </Reveal>
      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("ref")}</p>
          <p data-ref className="font-display mt-2 text-4xl tracking-[0.06em] text-gold-soft">{b.ref}</p>
          <p className="font-display mt-10 text-2xl">{b.a.title[locale]}</p>
          <p className="mt-2 text-mist">{when} · {b.time}</p>
          <p className="text-mist">{b.a.meetingPoint.name}</p>
          {email && <p className="mt-6 text-sm text-mist">{t("sent", { email })}</p>}
          <div className="mt-10 flex flex-wrap gap-4">
            <button type="button" onClick={download} className="rounded-full bg-gold px-7 py-3.5 text-[0.72rem] font-semibold tracking-[0.22em] text-night uppercase transition-colors hover:bg-gold-soft">{t("ics")}</button>
            <Button href="/" variant="ghost">{t("home")}</Button>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SummaryLines q={b.q} locale={locale} />
        </div>
      </div>
    </div>
  );
}
