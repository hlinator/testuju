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
    <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg sm:aspect-[4/3]">
      {on ? (
        <iframe
          ref={frame}
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          onLoad={() => frame.current?.focus({ preventScroll: true })}
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <>
          {preview}
          <div aria-hidden className="absolute inset-0 bg-[#0a1626]/60" />
          <div className="on-photo absolute inset-0 flex flex-col items-start justify-end gap-3 p-5 md:p-7">
            <button type="button" onClick={() => setOn(true)} className="btn btn-primary">{showLabel}</button>
            <p className="text-sm">{note}</p>
          </div>
        </>
      )}
    </div>
  );
}
