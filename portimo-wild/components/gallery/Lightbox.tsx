"use client";
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Locale, Photo } from "@/content/types";
import { Arrow } from "@/components/brand/icons";

/** Native modal <dialog>: focus trap + Escape for free. Arrow keys and swipe navigate. */
export function Lightbox({ photos, index, locale, onIndex, onClose }: { photos: Photo[]; index: number; locale: Locale; onIndex: (i: number) => void; onClose: () => void }) {
  const t = useTranslations("gallery");
  const ref = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const p = photos[index];
  const n = photos.length;
  const go = (d: number) => onIndex((index + d + n) % n);

  // layout effect: close() must run while the dialog is still in the DOM
  useLayoutEffect(() => {
    const d = ref.current;
    if (!d) return;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      if (d.open) d.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={p.alt[locale]}
      onCancel={(e) => (e.preventDefault(), onClose())}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onPointerDown={(e) => (swipe.current = e.clientX)}
      onPointerUp={(e) => {
        if (swipe.current === null) return;
        const dx = e.clientX - swipe.current;
        swipe.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-night/95 p-0 text-snow backdrop:bg-transparent"
    >
      <div className="grid h-full grid-rows-[auto_1fr_auto] gap-4 p-5 md:p-8">
        <div className="flex items-center justify-between text-xs tracking-[0.2em] text-mist uppercase">
          <span aria-live="polite">{t("counter", { i: index + 1, n })}</span>
          <button type="button" onClick={onClose} className="rounded-full border border-snow/20 px-4 py-2 transition-colors hover:border-gold" autoFocus>
            {t("close")} ✕
          </button>
        </div>
        <div className="relative min-h-0" onClick={(e) => e.target === e.currentTarget && onClose()}>
          <Image key={p.id} data-lightbox-img src={p.src} alt={p.alt[locale]} fill sizes="100vw" className="object-contain" style={{ viewTransitionName: undefined }} />
        </div>
        <div className="flex items-center justify-between gap-4">
          <button type="button" onClick={() => go(-1)} aria-label={t("prev")} className="grid size-12 place-items-center rounded-full border border-snow/20 transition-colors hover:border-gold">
            <Arrow size={18} className="rotate-180" />
          </button>
          <a href={p.credit.url} target="_blank" rel="noopener noreferrer" className="text-xs text-mist hover:text-snow">{t("credit", { name: p.credit.name })}</a>
          <button type="button" onClick={() => go(1)} aria-label={t("next")} className="grid size-12 place-items-center rounded-full border border-snow/20 transition-colors hover:border-gold">
            <Arrow size={18} />
          </button>
        </div>
      </div>
    </dialog>
  );
}
