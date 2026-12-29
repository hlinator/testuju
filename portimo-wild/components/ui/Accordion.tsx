"use client";
import { useId, useState } from "react";

export type AccordionItem = { id: string; q: string; a: string };

/** Accessible disclosure list with animated height (CSS grid trick). */
export function Accordion({ items, defaultOpen, itemProps }: { items: AccordionItem[]; defaultOpen?: string; itemProps?: Record<`data-${string}`, string> }) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <ul className="divide-y divide-ink/20 border-y border-ink/20">
      {items.map((it) => {
        const isOpen = open === it.id;
        const pid = `${base}-${it.id}`;
        return (
          <li key={it.id} {...itemProps}>
            <h3 className="tracking-[-0.01em]">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={pid}
                onClick={() => setOpen(isOpen ? null : it.id)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg leading-snug hover:text-accent md:text-xl"
              >
                {it.q}
                <svg aria-hidden viewBox="0 0 16 16" className={`size-4 shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                  <path d="m2 5 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              </button>
            </h3>
            <div id={pid} role="region" inert={!isOpen} className={`grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out)] ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <p className="max-w-[65ch] pb-6 text-muted">{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
