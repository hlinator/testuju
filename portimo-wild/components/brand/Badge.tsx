import { siteConfig } from "@/site.config";
import { LogoMark } from "./Logo";

/** Round badge: NAME · LAPLAND · FINLAND around the mark. */
export function Badge({ className = "", size = 160 }: { className?: string; size?: number }) {
  const text = `${siteConfig.name.primary} ${siteConfig.name.script} · Lapland · Finland ·`.toUpperCase();
  return (
    <span className={`relative inline-grid place-items-center ${className}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 animate-[spin_40s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id="badge-circle" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" />
        </defs>
        <circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" strokeWidth="1" opacity=".6" />
        <text fontSize="13" letterSpacing="4.2" fill="currentColor" className="font-sans">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <LogoMark className="w-1/2 text-snow" />
    </span>
  );
}
