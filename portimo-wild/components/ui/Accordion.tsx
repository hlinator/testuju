"use client";
import { useId, useState } from "react";

export type AccordionItem = { id: string; q: string; a: string };

/** Accessible disclosure list with animated height (CSS grid trick). */
export function Accordion({ items, defaultOpen, itemProps }: { items: AccordionItem[]; defaultOpen?: string; itemProps?: Record<`data-${string}`, string> }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <ul className="divide-y divide-snow/10 border-y border-snow/10">
      {items.map((it) => {
        const isOpen = open === it.id;
        const pid = `${base}-${it.id}`;
        return (
          <li key={it.id} {...itemProps}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-xl md:text-2xl">{it.q}</span>
                <span aria-hidden className="relative size-4 shrink-0">
                  <span className="absolute top-1/2 left-0 h-px w-4 bg-gold" />
                  <span className={`absolute top-1/2 left-0 h-px w-4 bg-gold transition-transform duration-500 ease-[var(--ease-out)] ${isOpen ? "" : "rotate-90"}`} />
                </span>
              </button>
            </h3>
            <div id={pid} role="region" inert={!isOpen} className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 text-mist">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
