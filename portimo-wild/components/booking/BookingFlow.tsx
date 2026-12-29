"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { activities, getActivity } from "@/content/activities";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { getAvailability, availableDates } from "@/lib/availability";
import { quote, ADD_ONS, ADDON_PRICES, type AddOn } from "@/lib/pricing";
import type { Step } from "@/lib/booking-params";
import { dateLocale, formatDuration, formatPrice } from "@/lib/format";
import { useRouter } from "@/i18n/navigation";
import { iconMap } from "@/components/brand/icons";
import { useBooking } from "./useBooking";
import { Stepper } from "./Stepper";
import { Calendar } from "./Calendar";
import { Counter } from "./Counter";
import { DetailsForm, detailsSchema, readDetails } from "./DetailsForm";
import { SummaryLines } from "./SummaryLines";

const H2 = "title-md outline-none";
const PRIMARY = "btn btn-primary";

function newRef() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "PW-" + Array.from(bytes, (b) => abc[b % abc.length]).join("");
}

export function BookingFlow() {
  const t = useTranslations("book");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const { today, parsed, go } = useBooking();
  const heading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const step = parsed?.params.step;

  // move focus to the new step's heading (not on first load)
  useEffect(() => {
    if (!step) return;
    if (firstRender.current) return void (firstRender.current = false);
    heading.current?.focus({ preventScroll: true });
    heading.current?.closest("section")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);  

  if (!today || !parsed) return <div className="min-h-[60vh]" aria-busy />;
  const { params: p, error } = parsed;
  const a = p.activity ? getActivity(p.activity) : undefined;
  const slots = a && p.date ? getAvailability(a, p.date, today) : [];
  const spots = slots.find((s) => s.time === p.time)?.spotsLeft ?? 0;
  const maxReachable = (p.time ? 5 : p.activity ? 2 : 1) as Step;
  const maxGuests = a ? Math.min(a.groupMax, spots || a.groupMax) : 8;
  const kidsAllowed = a ? a.minAge < 12 : true;
  const q = a ? quote(a, p, p.addOns) : null;
  const addOnsFor = ADD_ONS.filter((x) => x !== "dog" || a?.dogFriendly);
  const toggle = (x: AddOn) => go({ addOns: p.addOns.includes(x) ? p.addOns.filter((y) => y !== x) : [...p.addOns, x] }, "replace");

  const months = (() => {
    const first = today.slice(0, 7);
    const list = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(Date.UTC(+first.slice(0, 4), +first.slice(5, 7) - 1 + i, 1));
      return d.toISOString().slice(0, 7);
    });
    return { first, last: list[6], initial: (a && list.find((m) => availableDates(a, m, today).length > 0)) ?? first };
  })();

  const confirm = () => {
    if (!a || !q || !detailsSchema.safeParse({ phone: "", notes: "", ...readDetails() }).success) return go({ step: 4 });
    const sp = new URLSearchParams({ ref: newRef(), activity: a.slug, date: p.date!, time: p.time!, adults: String(p.adults), children: String(p.children) });
    if (p.addOns.length) sp.set("addons", p.addOns.join(","));
    router.push(`/book/confirmed?${sp}`);
  };

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <Stepper step={p.step} maxReachable={maxReachable} onJump={(s) => go({ step: s })} />
        {error && (
          <p role="alert" data-booking-error className="mt-8 rounded-sm bg-bg-2 p-4 font-semibold">{t(`errors.${error}`)}</p>
        )}
        <section key={p.step} className="step-in mt-10 scroll-mt-28" aria-labelledby="step-h">
            {p.step === 1 && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("activity.title")}</h2>
                <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                  {activities.map((x) => {
                    const Icon = iconMap[x.icon];
                    const on = x.slug === p.activity;
                    return (
                      <li key={x.slug}>
                        <button type="button" aria-pressed={on} onClick={() => go({ activity: x.slug, date: undefined, time: undefined, children: x.minAge >= 12 ? 0 : p.children, step: 2 })} className={`flex w-full items-center gap-4 rounded-sm border-[1.5px] p-4 text-left transition-colors ${on ? "border-ink bg-bg-2" : "border-ink/30 hover:border-ink"}`}>
                          <Icon size={28} className="shrink-0" />
                          <span className="min-w-0">
                            <span className="font-semibold tracking-[-0.02em] block text-lg leading-tight">{x.title[locale]}</span>
                            <span className="flex gap-4 text-muted"><span>{formatDuration(x.durationMin, locale)}</span><span>{formatPrice(x.price.adult, locale)}</span></span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}

            {p.step === 2 && a && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("date.title")}</h2>
                <div className="mt-10 grid gap-12 md:grid-cols-2">
                  <Calendar
                    value={p.date}
                    initialMonth={months.initial}
                    minMonth={months.first}
                    maxMonth={months.last}
                    isAvailable={(d) => getAvailability(a, d, today).some((s) => s.spotsLeft > 0)}
                    onSelect={(d) => go({ date: d, time: undefined }, "replace")}
                  />
                  <div>
                    <p className="font-semibold">{t("date.times")}</p>
                    {p.date ? (
                      <ul className="mt-5 space-y-3" role="radiogroup" aria-label={t("date.times")}>
                        {slots.map((s) => (
                          <li key={s.time}>
                            <button type="button" role="radio" aria-checked={p.time === s.time} disabled={s.spotsLeft === 0} onClick={() => go({ time: s.time, step: 3 })} className={`flex w-full items-center justify-between rounded-sm border-[1.5px] px-5 py-3.5 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${p.time === s.time ? "border-ink bg-bg-2" : "border-ink/30 enabled:hover:border-ink"}`}>
                              <span className="font-semibold tracking-[-0.02em] text-2xl tabular-nums">{s.time}</span>
                              <span className={s.spotsLeft > 0 && s.spotsLeft <= 3 ? "font-semibold" : "text-muted"}>{t("date.spots", { n: s.spotsLeft })}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-5 text-muted">{t("date.pickDay")}</p>
                    )}
                  </div>
                </div>
              </>
            )}

            {p.step === 3 && a && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("guests.title")}</h2>
                <div className="mt-8 max-w-xl">
                  <Counter label={t("guests.adults")} hint={t("guests.adultsHint")} value={p.adults} min={1} max={maxGuests - p.children} onChange={(n) => go({ adults: n }, "replace")} />
                  {kidsAllowed ? (
                    <Counter label={t("guests.children")} hint={t("guests.childrenHint")} value={p.children} min={0} max={maxGuests - p.adults} onChange={(n) => go({ children: n }, "replace")} />
                  ) : (
                    <p className="border-b border-ink/10 py-6 text-muted">{t("guests.childrenNone", { n: a.minAge })}</p>
                  )}
                  <p className="mt-4 text-sm text-muted">{t("guests.max", { n: maxGuests })}</p>
                </div>
                <fieldset className="mt-10">
                  <legend className="text-xl font-semibold">{t("guests.addons")}</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {addOnsFor.map((x) => {
                      const on = p.addOns.includes(x);
                      const price = ADDON_PRICES[x] === 0 ? t("guests.free") : `${formatPrice(ADDON_PRICES[x], locale)} ${x === "transfer" ? t("guests.perBooking") : t("guests.perPerson")}`;
                      return (
                        <label key={x} className={`flex cursor-pointer items-start gap-4 rounded-sm border-[1.5px] p-4 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-accent ${on ? "border-ink bg-bg-2" : "border-ink/30 hover:border-ink"}`}>
                          <input type="checkbox" checked={on} onChange={() => toggle(x)} className="mt-1 size-5 shrink-0 accent-[var(--btn)]" />
                          <span>
                            <span className="block">{t(`guests.addon.${x}`)}</span>
                            <span className="block text-sm text-muted">{t(`guests.addonHint.${x}`)}</span>
                            <span className="mt-1 block font-semibold">{price}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
                <button type="button" className={`${PRIMARY} mt-12`} disabled={!!error} onClick={() => go({ step: 4 })}>{t("next")}</button>
              </>
            )}

            {p.step === 4 && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("details.title")}</h2>
                <div className="mt-10">
                  <DetailsForm locale={locale} submitLabel={t("next")} onValid={() => go({ step: 5 })} />
                </div>
              </>
            )}

            {p.step === 5 && a && q && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("summary.title")}</h2>
                <SummaryLines q={q} locale={locale} />
                <p className="mt-8 text-sm text-muted">{t("summary.policy")}</p>
                <button type="button" className={`${PRIMARY} mt-10`} onClick={confirm}>{t("summary.confirm")}</button>
              </>
            )}
          </section>
        {p.step > 1 && (
          <button type="button" onClick={() => go({ step: (p.step - 1) as Step })} className="link mt-10 py-1">
            {t("back")}
          </button>
        )}
        <p className="mt-12 text-sm text-muted">{t("summary.demo")}</p>
      </div>

      {a && (
        <aside className="lg:col-span-4">
          <div className="sticky top-24 overflow-hidden rounded-sm bg-bg-2">
            <div className="relative aspect-[16/10]">
              <Image src={photo(a.images[0]).src} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="font-semibold tracking-[-0.02em] text-2xl leading-tight">{a.title[locale]}</p>
              <dl className="mt-3 space-y-1">
                {p.date && (
                  <div className="flex justify-between"><dt className="text-muted">{t("steps.2")}</dt><dd>{new Intl.DateTimeFormat(dateLocale(locale), { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${p.date}T00:00:00Z`))}{p.time && `, ${p.time}`}</dd></div>
                )}
                {p.step >= 3 && <div className="flex justify-between"><dt className="text-muted">{t("steps.3")}</dt><dd>{p.adults + p.children}</dd></div>}
              </dl>
              {q && p.step >= 3 && (
                <p className="mt-5 flex items-baseline justify-between border-t border-ink/10 pt-4">
                  <span className="font-semibold">{t("summary.total")}</span>
                  <span data-running-total className="font-semibold tracking-[-0.02em] text-3xl">{formatPrice(q.total, locale)}</span>
                </p>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
