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
        className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-25"
      />
      <div className="nova-container relative py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-3.5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-nova-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-nova-gold" />
                {eyebrow}
              </span>
              {badgeText && <Badge variant="gold">{badgeText}</Badge>}
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-nova-white leading-[1.08]">
              {title}
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-nova-white/75 max-w-2xl">
              {description}
            </p>

            {actions && (
              <div className="flex flex-wrap gap-3 pt-1.5">{actions}</div>
            )}
          </div>

          {/* Balanced desktop institutional crest panel */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-end">
            <div className="w-full max-w-xs rounded-2xl border border-white/10 bg-[#101B32]/65 p-5 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-nova-gold">
                  NOVA Institution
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
                    strokeWidth="1"
                    strokeOpacity="0.4"
                  />
                  <ellipse
                    cx="16"
                    cy="16"
                    rx="13"
                    ry="5.5"
                    transform="rotate(-28 16 16)"
                    stroke="#3156A3"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M16 7 L17.8 14.2 L25 16 L17.8 17.8 L16 25 L14.2 17.8 L7 16 L14.2 14.2 Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <p className="mt-3 font-mono text-[11px] leading-relaxed tracking-[0.16em] text-nova-white/70">
                LEARN. INVESTIGATE.
                <br />
                COMPETE. CREATE.
              </p>
              <div className="mt-3.5 flex items-center justify-between text-[11px] text-nova-white/55">
                <span>Grades 5–11</span>
                <span className="text-nova-gold/90">4 Core Pillars</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
