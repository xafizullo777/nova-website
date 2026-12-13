"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Sparkles, Trophy, UserPlus } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";

export function HeroSection() {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden nova-airy-bg pt-10 pb-14 sm:pt-16 sm:pb-20">
      <div className="nova-container">
        <div className="relative overflow-hidden rounded-[2rem] border border-nova-navy/[0.08] bg-white p-6 shadow-academic-lg dark:border-white/10 dark:bg-[#101B32] sm:p-10 lg:p-12">
          {/* Subtle Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-nova-blue/15 blur-3xl dark:bg-nova-blue/30"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-nova-gold/15 blur-3xl dark:bg-nova-gold/20"
          />

          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-5 lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-nova-gold/40 bg-nova-gold/12 px-3.5 py-1 text-xs font-bold text-nova-navy dark:text-nova-gold">
                <Sparkles className="h-3.5 w-3.5 text-nova-gold-deep dark:text-nova-gold" />
                5–11-sinflar uchun maktab ilm-fan klubi
              </span>

              <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-nova-navy dark:text-white sm:text-5xl">
                NOVA — Ilm-fan va{" "}
                <span className="text-nova-blue dark:text-nova-gold">
                  Olimpiada
                </span>{" "}
                Platformasi
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-nova-navy/70 dark:text-white/75 sm:text-base">
                Matematika, Fizika, Ingliz tili va Dasturlash bo&apos;yicha
                maktab olimpiadalariga yoziling, natijalaringizni kuzating va
                rasmiy PDF sertifikatlaringizni bir joyda saqlang.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/olympiads"
                  className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white shadow-academic transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft"
                >
                  <Trophy className="h-4 w-4" />
                  Olimpiadalar
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={user ? (user.role === "admin" ? "/admin" : "/dashboard") : "/membership"}
                  className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <UserPlus className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                  {user
                    ? user.role === "admin"
                      ? "Admin panel"
                      : "Kabinetim"
                    : "A'zo bo'lish"}
                </Link>

                <Link
                  href="/verify"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-nova-navy/75 hover:text-nova-blue dark:text-white/75 dark:hover:text-nova-gold"
                >
                  <Award className="h-4 w-4 text-nova-gold" />
                  Sertifikat tekshirish
                </Link>
              </div>
            </div>

            {/* Right 3D Emblem */}
            <div className="flex justify-center lg:col-span-5">
              <div className="relative h-56 w-56 sm:h-64 sm:w-64 nova-float">
                <Image
                  src="/images/nova-crystal-hero.webp"
                  alt="NOVA 3D Kristall Emblemasi"
                  fill
                  priority
                  sizes="(max-width: 640px) 224px, 256px"
                  className="rounded-full object-contain drop-shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
