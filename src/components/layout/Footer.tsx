import React from "react";
import Link from "next/link";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { SUBJECT_LINKS } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101B32] text-nova-white">
      <div className="nova-container pt-14 pb-28 sm:pt-16 sm:pb-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="[&_span]:text-nova-white">
              <NovaLogo showSubtitle size="md" />
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-nova-gold">
              LEARN. INVESTIGATE. COMPETE. CREATE.
            </p>
            <p className="max-w-md text-sm leading-relaxed text-nova-white/70">
              NOVA Science &amp; Olympiad Society is a school-wide academic
              organization uniting olympiad preparation, scientific research,
              and technological innovation for Grades 5–11.
            </p>
          </div>

          {/* Departments Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Departments
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              <li>
                <Link
                  href="/departments"
                  className="hover:text-nova-gold transition-colors"
                >
                  All Departments
                </Link>
              </li>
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

          {/* Programs Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Programs
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              <li>
                <Link
                  href="/olympiads"
                  className="hover:text-nova-gold transition-colors"
                >
                  Olympiads
                </Link>
              </li>
              <li>
                <Link
                  href="/research"
                  className="hover:text-nova-gold transition-colors"
                >
                  Research &amp; Innovation
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-nova-gold transition-colors"
                >
                  Events Calendar
                </Link>
              </li>
              <li>
                <Link
                  href="/academics"
                  className="hover:text-nova-gold transition-colors"
                >
                  Academic Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Society Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              Society
            </h3>
            <ul className="space-y-2.5 text-sm text-nova-white/75">
              <li>
                <Link
                  href="/about"
                  className="hover:text-nova-gold transition-colors"
                >
                  About NOVA
                </Link>
              </li>
              <li>
                <Link
                  href="/leadership"
                  className="hover:text-nova-gold transition-colors"
                >
                  Leadership
                </Link>
              </li>
              <li>
                <Link
                  href="/membership"
                  className="hover:text-nova-gold transition-colors"
                >
                  Membership
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-nova-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-xs text-nova-white/55">
          <p>
            © {new Date().getFullYear()} NOVA Science &amp; Olympiad Society. All
            rights reserved.
          </p>
          <p>Grades 5–11 • Student Academic &amp; Olympiad Platform</p>
        </div>
      </div>
    </footer>
  );
}
