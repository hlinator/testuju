import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

export function SectionHeading({ eyebrow, title, children, className = "", align = "left" }: { eyebrow: string; title: string; children?: ReactNode; className?: string; align?: "left" | "center" }) {
  return (
    <Reveal className={`${align === "center" ? "text-center" : ""} ${className}`}>
      <p className={`flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase ${align === "center" ? "justify-center" : ""}`}>
        <span aria-hidden className="h-px w-8 bg-current opacity-60" />
        {eyebrow}
      </p>
      <h2 className="font-display mt-5 text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.05]">
        <SplitText text={title} />
      </h2>
      {children}
    </Reveal>
  );
}
