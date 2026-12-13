import React from "react";
import Link from "next/link";
import { NovaLogo } from "@/components/ui/NovaLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#101B32] text-nova-white">
      <div className="nova-container pt-12 pb-24 sm:pt-14 sm:pb-28">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md space-y-3">
            <div className="[&_span]:text-nova-white">
              <NovaLogo showSubtitle size="md" />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-nova-gold">
              O&apos;RGAN. IZLAN. BELLASH. YARAT.
            </p>
            <p className="text-sm leading-relaxed text-nova-white/70">
              5–11-sinf o&apos;quvchilari uchun maktab fan olimpiadalari,
              imtihonlar kalendari va rasmiy sertifikatlar platformasi.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-nova-white/80">
            <Link href="/" className="hover:text-nova-gold transition-colors">
              Bosh sahifa
            </Link>
            <Link
              href="/olympiads"
              className="hover:text-nova-gold transition-colors"
            >
              Olimpiadalar
            </Link>
            <Link
              href="/events"
              className="hover:text-nova-gold transition-colors"
            >
              Kalendar
            </Link>
            <Link
              href="/verify"
              className="hover:text-nova-gold transition-colors"
            >
              Sertifikat tekshirish
            </Link>
            <Link
              href="/membership"
              className="hover:text-nova-gold transition-colors"
            >
              A&apos;zo bo&apos;lish
            </Link>
            <Link
              href="/dashboard"
              className="hover:text-nova-gold transition-colors"
            >
              Kabinet
            </Link>
            <a
              href="https://t.me/Nova_olympiad"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-nova-gold transition-colors"
            >
              Telegram (@Nova_olympiad)
            </a>
            <a
              href="https://t.me/nova_olympiad_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-nova-gold transition-colors"
            >
              Bot (@nova_olympiad_bot)
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-5 text-xs text-nova-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} NOVA Science &amp; Olympiad Society.</p>
          <p>5–11-sinflar • Ilm-fan va Olimpiada Platformasi</p>
        </div>
      </div>
    </footer>
  );
}
