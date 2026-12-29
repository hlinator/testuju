"use client";

import { useRef, useState, type ReactNode } from "react";

/**
 * Click-to-load Google Maps. Until the visitor asks for it, nothing is requested
 * from Google (no ~1 MB of map JS, no cookies) — only the static preview is shown.
 */
export function MapEmbed({
  src,
  title,
  showLabel,
  note,
  preview,
}: {
  src: string;
  title: string;
  showLabel: string;
  note: string;
  preview: ReactNode;
}) {
  const [on, setOn] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] border border-snow/10 bg-bg-2 sm:aspect-[4/3]">
      {on ? (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => frame.current?.focus({ preventScroll: true })}
          className="absolute inset-0 size-full border-0 [filter:invert(.9)_hue-rotate(180deg)_saturate(.6)_brightness(.95)]"
        />
      ) : (
        <>
          {preview}
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,20,28,.78)_0%,rgba(10,20,28,.6)_55%,rgba(10,20,28,.85)_100%)]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
            <svg aria-hidden viewBox="0 0 24 32" className="h-9 w-7 text-gold">
              <path d="M12 31s10-11.2 10-19A10 10 0 0 0 2 12c0 7.8 10 19 10 19Z" fill="none" stroke="currentColor" strokeWidth="1.3" />
              <circle cx="12" cy="12" r="3.2" fill="currentColor" />
            </svg>
            <button
              type="button"
              onClick={() => setOn(true)}
              className="rounded-full border border-gold/60 bg-night/60 px-7 py-3 text-[0.72rem] tracking-[0.22em] text-snow uppercase transition-colors hover:border-gold hover:bg-gold hover:text-night focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              {showLabel}
            </button>
            <p className="max-w-[26ch] text-xs text-snow/80">{note}</p>
          </div>
        </>
      )}
    </div>
  );
}
