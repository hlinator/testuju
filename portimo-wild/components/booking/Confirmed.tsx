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
import { SummaryLines } from "./SummaryLines";
import { useStoredDetails } from "./DetailsForm";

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
    <div>
      <h1 className="title-lg">{t("title")}</h1>
      <p className="mt-4 text-lg text-muted">{t("lead")}</p>
      <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-sm text-muted">{t("ref")}</p>
          <p data-ref className="font-semibold tracking-[-0.02em] mt-2 text-4xl ">{b.ref}</p>
          <p className="font-semibold tracking-[-0.02em] mt-10 text-2xl">{b.a.title[locale]}</p>
          <p className="mt-2 text-muted">{when}, {b.time}</p>
          <p className="text-muted">{b.a.meetingPoint.name}</p>
          {email && <p className="mt-6 text-sm text-muted">{t("sent", { email })}</p>}
          <div className="mt-10 flex flex-wrap gap-3">
            <button type="button" onClick={download} className="btn btn-primary">{t("ics")}</button>
            <Button href="/">{t("home")}</Button>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SummaryLines q={b.q} locale={locale} />
        </div>
      </div>
    </div>
  );
}
