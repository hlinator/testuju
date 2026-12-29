import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const styles = { primary: "btn btn-primary", secondary: "btn btn-secondary" } as const;

type Props = {
  href: ComponentProps<typeof Link>["href"];
  variant?: keyof typeof styles;
  className?: string;
  children: ReactNode;
};

export function Button({ href, variant = "secondary", className = "", children }: Props) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}
