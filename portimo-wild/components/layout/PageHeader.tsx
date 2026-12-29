import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Typographic page header (no photo) — lots of space, script accent. */
export function PageHeader({ eyebrow, title, script, lead, compact }: { eyebrow: string; title: string; script?: string; lead?: string; compact?: boolean }) {
  return (
    <header className={`mx-auto max-w-[1440px] px-5 md:px-10 ${compact ? "pt-36 pb-14 md:pt-44 md:pb-16" : "pt-44 pb-20 md:pt-56 md:pb-28"}`}>
      <Reveal>
        <p className="flex items-center gap-4 text-[0.7rem] font-medium tracking-[0.32em] text-gold uppercase">
          <span aria-hidden className="h-px w-8 bg-current opacity-60" />
          {eyebrow}
        </p>
        <h1 className={`font-display mt-6 max-w-4xl leading-[1] ${compact ? "text-[clamp(2.4rem,5vw,4.4rem)]" : "text-[clamp(2.8rem,7vw,6.2rem)]"}`}>
          <SplitText text={title} />
          {script && <span className="font-script text-gold-soft mt-1 block pl-[0.3em] text-[0.8em] leading-[1.15]">{script}</span>}
        </h1>
        {lead && <p className="mt-8 max-w-xl text-lg text-mist">{lead}</p>}
      </Reveal>
    </header>
  );
}
