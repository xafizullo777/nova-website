"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Sparkles, Trophy, UserPlus } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";

export function HeroSection() {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden nova-airy-bg pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="nova-container">
        <div className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-nova-navy/15 bg-[#0B1324] p-6 text-white shadow-academic-lg dark:border-white/15 sm:min-h-[440px] sm:p-10 lg:p-14">
          {/* Background Architectural Image */}
          <Image
            src="/images/hero-campus.webp"
            alt="NOVA Ilm-fan va Olimpiada Akademiyasi"
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right"
          />

          {/* Contrast Gradient Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/95 via-[#0B1324]/80 to-[#0B1324]/30 sm:via-[#0B1324]/70 sm:to-transparent"
          />

          <div className="relative z-10 flex min-h-[330px] flex-col justify-center sm:min-h-[360px]">
            <div className="max-w-xl space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-nova-gold/40 bg-nova-gold/15 px-3.5 py-1 text-xs font-bold text-nova-gold backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-nova-gold" />
                5–11-sinflar uchun maktab ilm-fan klubi
              </span>

              <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl">
                NOVA — Ilm-fan va{" "}
                <span className="text-nova-gold">Olimpiada</span> Platformasi
              </h1>

              <p className="max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
                Matematika, Fizika, Ingliz tili va Dasturlash bo&apos;yicha
                maktab olimpiadalariga yoziling, imtihon sanalarini kuzating va
                rasmiy PDF sertifikatlaringizni bir joyda saqlang.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/olympiads"
                  className="inline-flex items-center gap-2 rounded-full bg-nova-gold px-6 py-3 text-sm font-bold text-nova-navy shadow-academic transition hover:bg-nova-gold-soft"
                >
                  <Trophy className="h-4 w-4" />
                  Olimpiadalar
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={
                    user
                      ? user.role === "admin"
                        ? "/admin"
                        : "/dashboard"
                      : "/membership"
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <UserPlus className="h-4 w-4 text-nova-gold" />
                  {user
                    ? user.role === "admin"
                      ? "Admin panel"
                      : "Kabinetim"
                    : "A'zo bo'lish"}
                </Link>

                <Link
                  href="/verify"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-white/80 transition hover:text-nova-gold"
                >
                  <Award className="h-4 w-4 text-nova-gold" />
                  Sertifikat tekshirish
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
