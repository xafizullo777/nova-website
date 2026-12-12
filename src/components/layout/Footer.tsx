import React from "react";
import Link from "next/link";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { SUBJECT_LINKS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-nova-navy/10 dark:border-white/10 bg-nova-navy text-nova-white">
      <div className="nova-container py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="[&_span]:text-nova-white">
              <NovaLogo showSubtitle size="md" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-nova-gold">
              LEARN. INVESTIGATE. COMPETE. CREATE.
            </p>
            <p className="max-w-md text-sm leading-relaxed text-nova-white/75">
              NOVA Science &amp; Olympiad Society — maktab o‘quvchilari uchun
              fan olimpiadalari, ilmiy tadqiqotlar, zamonaviy texnologiya va
              akademik rivojlanishni birlashtiruvchi platforma.
            </p>
          </div>

          {/* Subjects Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Fanlar
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              {SUBJECT_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-nova-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Akademik Bo‘limlar
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              <li>
                <Link
                  href="/olympiads"
                  className="hover:text-nova-gold transition-colors"
                >
                  Olimpiadalar
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="hover:text-nova-gold transition-colors"
                >
                  Ilmiy tadqiqotlar
                </Link>
              </li>
              <li>
                <Link
                  href="/technology"
                  className="hover:text-nova-gold transition-colors"
                >
                  Texnologiya va AI
                </Link>
              </li>
              <li>
                <Link
                  href="/academics"
                  className="hover:text-nova-gold transition-colors"
                >
                  Akademik ta&apos;lim
                </Link>
              </li>
            </ul>
          </div>

          {/* Society Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Jamiyat
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              <li>
                <Link
                  href="/events"
                  className="hover:text-nova-gold transition-colors"
                >
                  Tadbirlar
                </Link>
              </li>
              <li>
                <Link
                  href="/team"
                  className="hover:text-nova-gold transition-colors"
                >
                  NOVA jamoasi
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-nova-gold transition-colors"
                >
                  Biz haqimizda
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-nova-white/60">
          <p>© {new Date().getFullYear()} NOVA Science &amp; Olympiad Society. Barcha huquqlar himoyalangan.</p>
          <p>Frontend v1.0 • Kelgusi bosqichda backend integratsiyasiga tayyor arxitektura</p>
        </div>
      </div>
    </footer>
  );
}
