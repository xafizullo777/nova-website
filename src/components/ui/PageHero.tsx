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
    <section className="relative overflow-hidden nova-airy-bg border-b border-nova-navy/[0.08] dark:border-white/10">
      <div className="nova-container relative py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-nova-blue/15 bg-white/85 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-blue shadow-sm dark:border-nova-gold/25 dark:bg-white/10 dark:text-nova-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-nova-gold" />
                {eyebrow}
              </span>
              {badgeText && <Badge variant="gold">{badgeText}</Badge>}
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-nova-navy dark:text-white leading-[1.08]">
              {title}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-nova-navy/70 dark:text-white/75 max-w-2xl">
              {description}
            </p>

            {actions && (
              <div className="flex flex-wrap gap-3 pt-1">{actions}</div>
            )}
          </div>

          {/* Balanced desktop institutional pill card */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="w-full max-w-xs rounded-2xl border border-nova-navy/[0.08] bg-white/85 p-5 shadow-academic backdrop-blur-md dark:border-white/12 dark:bg-[#101B32]/80">
              <div className="flex items-center justify-between border-b border-nova-navy/[0.08] pb-3 dark:border-white/10">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  NOVA Society
                </span>
                <svg
                  viewBox="0 0 32 32"
                  className="h-6 w-6 text-nova-gold"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="13"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />
                  <ellipse
                    cx="16"
                    cy="16"
                    rx="13"
                    ry="5.5"
                    transform="rotate(-28 16 16)"
                    stroke="#3156A3"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M16 7 L17.8 14.2 L25 16 L17.8 17.8 L16 25 L14.2 17.8 L7 16 L14.2 14.2 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className="mt-3 font-mono text-[11px] font-medium leading-relaxed tracking-[0.16em] text-nova-navy/70 dark:text-white/75">
                LEARN. INVESTIGATE.
                <br />
                COMPETE. CREATE.
              </p>
              <div className="mt-3.5 flex items-center justify-between text-[11px] font-medium text-nova-navy/60 dark:text-white/60">
                <span>Grades 5–11</span>
                <span className="font-semibold text-nova-blue dark:text-nova-gold">
                  4 Core Pillars
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
