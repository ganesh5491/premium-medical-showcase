import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const styles = {
  ember:
    "bg-ember text-ember-foreground hover:brightness-105 shadow-soft",
  primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-soft",
  aqua: "bg-aqua text-aqua-foreground hover:brightness-105",
  light: "bg-ink-foreground text-ink hover:bg-ink-foreground/90",
  outlineLight:
    "border border-ink-foreground/40 text-ink-foreground hover:bg-ink-foreground/10",
  outline: "border border-foreground/25 text-foreground hover:bg-foreground/5",
} as const;

export const ctaClass = (variant: keyof typeof styles, className?: string) =>
  cn(
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold tracking-tight transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-[0.99] focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring",
    styles[variant],
    className,
  );

/** Every "audit" button on the site leads to the enquiry form on the home page. */
export function AuditLink({
  children,
  variant = "ember",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof styles;
  className?: string;
}) {
  return (
    <Link to="/" hash="audit" className={ctaClass(variant, className)}>
      {children}
      <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
