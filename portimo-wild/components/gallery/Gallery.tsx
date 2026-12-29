"use client";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Locale, Photo, SeasonKey } from "@/content/types";
import { Lightbox } from "./Lightbox";

type Item = { photo: Photo; seasons: SeasonKey[] };
const VT = "gallery-photo";

/** CSS-columns masonry + season filter; opening morphs the thumbnail into the lightbox. */
export function Gallery({ items, locale }: { items: Item[]; locale: Locale }) {
  const t = useTranslations("gallery");
  const [season, setSeason] = useState<"all" | SeasonKey>("all");
  const [open, setOpen] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const shown = items.filter((i) => season === "all" || i.seasons.includes(season));

  const withTransition = (el: HTMLElement | null, update: () => void) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce || !el) return update();
    el.style.viewTransitionName = VT;
    const vt = document.startViewTransition(() => {
      el.style.viewTransitionName = "";
      flushSync(update);
    });
    vt.finished.finally(() => (el.style.viewTransitionName = ""));
  };

  const show = (i: number, btn: HTMLButtonElement) => {
    opener.current = btn;
    withTransition(btn.querySelector("img"), () => setOpen(i));
  };
  const close = () => {
    const btn = opener.current;
    const big = document.querySelector<HTMLElement>("[data-lightbox-img]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce || !big || !btn) {
      flushSync(() => setOpen(null));
      btn?.focus();
      return;
    }
    big.style.viewTransitionName = VT;
    const thumb = btn.querySelector("img");
    const vt = document.startViewTransition(() => {
      flushSync(() => setOpen(null));
      if (thumb) thumb.style.viewTransitionName = VT;
    });
    vt.updateCallbackDone.then(() => btn.focus());
    vt.finished.finally(() => {
      if (thumb) thumb.style.viewTransitionName = "";
    });
  };

  return (
    <div>
      <fieldset className="flex items-center gap-1">
        <legend className="sr-only">{t("filter")}</legend>
        {(["all", "winter", "summer"] as const).map((s) => (
          <label key={s} className={`cursor-pointer rounded-full px-4 py-2 text-[0.7rem] font-semibold tracking-[0.2em] uppercase transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-gold ${season === s ? "bg-snow/10 text-gold-soft" : "text-snow/70 hover:text-snow"}`}>
            <input type="radio" name="gallery-season" className="sr-only" checked={season === s} onChange={() => setSeason(s)} />
            {s === "all" ? t("all") : s === "winter" ? <SeasonLabel s="winter" /> : <SeasonLabel s="summer" />}
          </label>
        ))}
      </fieldset>
      <ul className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
        {shown.map((it, i) => (
          <li key={it.photo.id} data-gallery-item className="break-inside-avoid">
            <button type="button" onClick={(e) => show(i, e.currentTarget)} aria-label={`${t("open")}: ${it.photo.alt[locale]}`} className="group relative block w-full overflow-hidden rounded-[4px]">
              <Image
                src={it.photo.src}
                alt=""
                width={800}
                height={i % 3 === 0 ? 1000 : i % 3 === 1 ? 600 : 800}
                sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 100vw"
                className="h-auto w-full object-cover transition-[transform,filter] duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.03] group-hover:brightness-110"
                style={{ aspectRatio: i % 3 === 0 ? "4/5" : i % 3 === 1 ? "4/3" : "1/1" }}
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && shown[open] && (
        <Lightbox
          photos={shown.map((s) => s.photo)}
          index={open}
          locale={locale}
          onIndex={setOpen}
          onClose={close}
        />
      )}
    </div>
  );
}

function SeasonLabel({ s }: { s: SeasonKey }) {
  const t = useTranslations("season");
  return <>{t(s)}</>;
}
