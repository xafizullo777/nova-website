import React from "react";
import { Badge } from "./Badge";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  actions?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  badgeText,
  actions,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden nova-spatial-bg text-nova-white border-b border-white/10">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-40"
      />
      <div className="nova-container relative py-14 sm:py-20">
        <div className="max-w-3xl space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-nova-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-nova-gold" />
              {eyebrow}
            </span>
            {badgeText && <Badge variant="gold">{badgeText}</Badge>}
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1]">
            {title}
          </h1>

          <p className="text-sm sm:text-lg leading-relaxed text-nova-white/75 max-w-2xl">
            {description}
          </p>

          {actions && <div className="flex flex-wrap gap-3 pt-2">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
