import React from "react";

type BadgeVariant = "navy" | "blue" | "gold" | "sample" | "neutral" | "success";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  navy: "bg-nova-navy text-nova-white dark:bg-nova-white/15 dark:text-nova-white border-transparent",
  blue: "bg-nova-blue/10 text-nova-blue dark:bg-nova-blue/25 dark:text-blue-200 border-nova-blue/20",
  gold: "bg-nova-gold/15 text-nova-gold-deep dark:bg-nova-gold/20 dark:text-nova-gold-soft border-nova-gold/35",
  sample:
    "bg-amber-500/12 text-amber-800 dark:bg-nova-gold/20 dark:text-nova-gold-soft border-amber-600/25 dark:border-nova-gold/35",
  neutral:
    "bg-nova-navy/5 text-nova-navy/80 dark:bg-white/10 dark:text-nova-white/80 border-nova-navy/10 dark:border-white/15",
  success:
    "bg-emerald-600/10 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300 border-emerald-600/25",
};

export function Badge({
  children,
  variant = "neutral",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
