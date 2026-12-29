"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { activities, getActivity } from "@/content/activities";
import { photo } from "@/content/photos";
import type { Locale } from "@/content/types";
import { getAvailability, availableDates } from "@/lib/availability";
import { quote, ADD_ONS, ADDON_PRICES, type AddOn } from "@/lib/pricing";
import type { Step } from "@/lib/booking-params";
import { formatDuration, formatPrice, dateLocale } from "@/lib/format";
import { useRouter } from "@/i18n/navigation";
import { iconMap } from "@/components/brand/icons";
import { useBooking } from "./useBooking";
import { Stepper } from "./Stepper";
import { Calendar } from "./Calendar";
import { Counter } from "./Counter";
import { DetailsForm, detailsSchema, readDetails } from "./DetailsForm";
import { SummaryLines } from "./SummaryLines";

const H2 = "font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight outline-none";
const PRIMARY = "rounded-full bg-gold px-8 py-3.5 text-[0.72rem] font-semibold tracking-[0.22em] text-night uppercase transition-colors hover:bg-gold-soft disabled:opacity-40";

function newRef() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(6));
  return "PW-" + Array.from(bytes, (b) => abc[b % abc.length]).join("");
}

export function BookingFlow() {
  const t = useTranslations("book");
  const locale = useLocale() as Locale;
  const reduce = useReducedMotion();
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
    heading.current?.closest("section")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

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

  const panel = {
    initial: reduce ? false : { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    exit: reduce ? { opacity: 0 } : { opacity: 0, y: -12, filter: "blur(4px)" },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <div className="grid gap-16 lg:grid-cols-12">
      <div className="lg:col-span-8">
        <Stepper step={p.step} maxReachable={maxReachable} onJump={(s) => go({ step: s })} />
        {error && (
          <p role="alert" data-booking-error className="mt-10 border-l-2 border-gold py-2 pl-5 text-snow">{t(`errors.${error}`)}</p>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.section key={p.step} {...panel} className="mt-14 scroll-mt-32" aria-labelledby="step-h">
            {p.step === 1 && (
              <>
                <h2 id="step-h" ref={heading} tabIndex={-1} className={H2}>{t("activity.title")}</h2>
                <ul className="mt-10 grid gap-4 sm:grid-cols-2">
                  {activities.map((x) => {
                    const Icon = iconMap[x.icon];
                    const on = x.slug === p.activity;
                    return (
                      <li key={x.slug}>
                        <button type="button" aria-pressed={on} onClick={() => go({ activity: x.slug, date: undefined, time: undefined, children: x.minAge >= 12 ? 0 : p.children, step: 2 })} className={`flex w-full items-center gap-4 border p-4 text-left transition-colors ${on ? "border-gold bg-snow/5" : "border-snow/10 hover:border-snow/30"}`}>
                          <Icon size={28} className="shrink-0 text-gold-soft" />
                          <span className="min-w-0">
                            <span className="font-display block text-lg leading-tight">{x.title[locale]}</span>
                            <span className="text-xs text-mist">{formatDuration(x.durationMin, locale)} · {formatPrice(x.price.adult, locale)}</span>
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
                    <p className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("date.times")}</p>
                    {p.date ? (
                      <ul className="mt-5 space-y-3" role="radiogroup" aria-label={t("date.times")}>
                        {slots.map((s) => (
                          <li key={s.time}>
                            <button type="button" role="radio" aria-checked={p.time === s.time} disabled={s.spotsLeft === 0} onClick={() => go({ time: s.time, step: 3 })} className={`flex w-full items-center justify-between border px-5 py-4 transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${p.time === s.time ? "border-gold bg-snow/5" : "border-snow/15 enabled:hover:border-snow/40"}`}>
                              <span className="font-display text-2xl tabular-nums">{s.time}</span>
                              <span className={`text-sm ${s.spotsLeft > 0 && s.spotsLeft <= 3 ? "text-gold-soft" : "text-mist"}`}>{t("date.spots", { n: s.spotsLeft })}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-5 text-mist">{t("date.pickDay")}</p>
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
                    <p className="border-b border-snow/10 py-6 text-mist">{t("guests.childrenNone", { n: a.minAge })}</p>
                  )}
                  <p className="mt-4 text-sm text-mist">{t("guests.max", { n: maxGuests })}</p>
                </div>
                <fieldset className="mt-14">
                  <legend className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("guests.addons")}</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {addOnsFor.map((x) => {
                      const on = p.addOns.includes(x);
                      const price = ADDON_PRICES[x] === 0 ? t("guests.free") : `${formatPrice(ADDON_PRICES[x], locale)} ${x === "transfer" ? t("guests.perBooking") : t("guests.perPerson")}`;
                      return (
                        <label key={x} className={`flex cursor-pointer items-start gap-4 border p-5 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-gold ${on ? "border-gold bg-snow/5" : "border-snow/15 hover:border-snow/40"}`}>
                          <input type="checkbox" checked={on} onChange={() => toggle(x)} className="mt-1 size-4 accent-[var(--gold)]" />
                          <span>
                            <span className="block">{t(`guests.addon.${x}`)}</span>
                            <span className="block text-sm text-mist">{t(`guests.addonHint.${x}`)}</span>
                            <span className="mt-1 block text-sm text-gold-soft">{price}</span>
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
                <p className="mt-8 text-sm text-mist">{t("summary.policy")}</p>
                <button type="button" className={`${PRIMARY} mt-10`} onClick={confirm}>{t("summary.confirm")}</button>
              </>
            )}
          </motion.section>
        </AnimatePresence>
        {p.step > 1 && (
          <button type="button" onClick={() => go({ step: (p.step - 1) as Step })} className="mt-12 border-b border-snow/30 pb-1 text-[0.7rem] font-semibold tracking-[0.2em] uppercase transition-colors hover:border-gold hover:text-gold-soft">
            ← {t("back")}
          </button>
        )}
        <p className="mt-20 text-xs tracking-[0.18em] text-mist/80 uppercase">{t("summary.demo")}</p>
      </div>

      {a && (
        <aside className="lg:col-span-4">
          <div className="sticky top-28 border border-snow/10">
            <div className="relative aspect-[16/10]">
              <Image src={photo(a.images[0]).src} alt="" fill sizes="(min-width:1024px) 30vw, 100vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="font-display text-2xl leading-tight">{a.title[locale]}</p>
              <dl className="mt-4 space-y-1 text-sm">
                {p.date && (
                  <div className="flex justify-between"><dt className="text-mist">{t("steps.2")}</dt><dd>{new Intl.DateTimeFormat(dateLocale(locale), { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${p.date}T00:00:00Z`))}{p.time && ` · ${p.time}`}</dd></div>
                )}
                {p.step >= 3 && <div className="flex justify-between"><dt className="text-mist">{t("steps.3")}</dt><dd>{p.adults + p.children}</dd></div>}
              </dl>
              {q && p.step >= 3 && (
                <p className="mt-5 flex items-baseline justify-between border-t border-snow/10 pt-4">
                  <span className="text-[0.66rem] tracking-[0.24em] text-mist uppercase">{t("summary.total")}</span>
                  <span data-running-total className="font-display text-3xl text-gold-soft">{formatPrice(q.total, locale)}</span>
                </p>
              )}
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
