import type { ReactNode, SVGProps } from "react";

export type IconProps = { size?: number; draw?: boolean; className?: string; title?: string } & Omit<
  SVGProps<SVGSVGElement>,
  "children"
>;

/** Thin-line icon base: 24 grid, 1.25 stroke, optional stroke-draw. */
export function Icon({ size = 28, draw, className = "", title, children, ...rest }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${draw ? "icon-draw" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}
