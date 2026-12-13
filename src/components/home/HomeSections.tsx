"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  Calendar,
  Clock,
  LayoutDashboard,
  Trophy,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const PILLARS: {
  slug: SubjectSlug;
  title: string;
  desc: string;
}[] = [
  {
    slug: "mathematics",
    title: "Matematika",
    desc: "Mantiq, algebra, geometriya va olimpiada masalalari.",
  },
  {
    slug: "physics",
    title: "Fizika",
    desc: "Mexanika, elektr, optika va tajribaviy topshiriqlar.",
  },
  {
    slug: "english",
    title: "Ingliz tili",
    desc: "Akademik yozuv, o'qish, nutq va xalqaro tayyorgarlik.",
  },
  {
    slug: "programming",
    title: "Dasturlash",
    desc: "Algoritmlar, Python/C++ va sun'iy intellekt loyihalari.",
  },
];

function getDaysRemaining(dateStr: string): number {
  const today = new Date();
  const todayMidnight = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return 0;
  return Math.round(
    (new Date(y, m - 1, d).getTime() - todayMidnight.getTime()) /
      (1000 * 60 * 60 * 24)
  );
}

export function HomeSections() {
  const { olympiads, announcements, calendarItems } = useAuth();

  const upcomingCalendar = calendarItems
    .filter((item) => getDaysRemaining(item.eventDate) >= 0)
    .slice(0, 3);

  return (
    <div className="nova-airy-bg pb-20 space-y-12">
      {/* 4 Yo'nalish */}
      <section className="nova-container">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
              Asosiy yo&apos;nalishlar
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-nova-navy dark:text-white sm:text-3xl">
              4 ta fan bo&apos;yicha tayyorgarlik
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => (
            <div
              key={item.slug}
              className="rounded-3xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic transition hover:-translate-y-0.5 hover:border-nova-blue/30 dark:border-white/10 dark:bg-[#101B32]"
            >
              <SubjectSticker subject={item.slug} size="md" />
              <h3 className="mt-4 font-display text-lg font-extrabold text-nova-navy dark:text-white">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-nova-navy/65 dark:text-white/65">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Yaqinlashayotgan Imtihon va Tanlovlar (Teskari sanoq) */}
      <section className="nova-container">
        <div className="rounded-[2rem] border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
                Teskari sanoq
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                Imtihon va Tanlovlar Kalendari
              </h2>
            </div>
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
            >
              To&apos;liq kalendar
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {upcomingCalendar.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-6 text-center dark:border-white/15 dark:bg-white/[0.03]">
              <Calendar className="mx-auto h-7 w-7 text-nova-gold" />
              <p className="mt-2.5 text-sm font-bold text-nova-navy dark:text-white">
                Yaqinlashayotgan imtihon va tanlovlar tez orada qo&apos;shiladi
              </p>
              <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                SAT, IELTS, Milliy Sertifikat va olimpiada muddatlari shu yerda
                kun sanab turadi.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {upcomingCalendar.map((item) => {
                const days = getDaysRemaining(item.eventDate);
                return (
                  <Link
                    key={item.id}
                    href="/events"
                    className="group rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-5 transition hover:border-nova-blue/40 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant="gold">{item.category}</Badge>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                        <Clock className="h-3 w-3" />
                        {days === 0
                          ? "Bugun!"
                          : days === 1
                          ? "Ertaga!"
                          : `${days} kun`}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-base font-extrabold text-nova-navy group-hover:text-nova-blue dark:text-white dark:group-hover:text-nova-gold">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
                      Sana: <strong>{item.eventDate}</strong>
                    </p>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Faol Olimpiadalar */}
      <section className="nova-container">
        <div className="rounded-[2rem] border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
                Jonli jadval
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                Olimpiadalar
              </h2>
            </div>
            <Link
              href="/olympiads"
              className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
            >
              Barchasini ko&apos;rish
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {olympiads.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-7 text-center dark:border-white/15 dark:bg-white/[0.03]">
              <Trophy className="mx-auto h-8 w-8 text-nova-gold" />
              <p className="mt-3 text-sm font-bold text-nova-navy dark:text-white">
                Hozircha faol olimpiada e&apos;lon qilinmagan
              </p>
              <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                Yangi olimpiadalar Admin panel orqali qo&apos;shilishi bilan shu
                yerda paydo bo&apos;ladi.
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {olympiads.slice(0, 3).map((item) => (
                <Link
                  key={item.id}
                  href="/olympiads"
                  className="group rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-5 transition hover:border-nova-blue/40 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <SubjectSticker subject={item.subjectSlug} size="sm" />
                    <Badge
                      variant={
                        item.status === "Ochiq"
                          ? "success"
                          : item.status === "Yakunlangan"
                          ? "neutral"
                          : "gold"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <h3 className="mt-3 font-display text-base font-extrabold text-nova-navy group-hover:text-nova-blue dark:text-white dark:group-hover:text-nova-gold">
                    {item.title}
                  </h3>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-nova-navy/65 dark:text-white/65">
                    <Calendar className="h-3.5 w-3.5 text-nova-gold" />
                    {item.scheduleLabel} • {item.gradeCategory}-sinf
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* So'nggi e'lonlar */}
      {announcements.length > 0 && (
        <section className="nova-container">
          <div className="rounded-[2rem] border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-nova-gold" />
              <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                So&apos;nggi e&apos;lonlar
              </h2>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {announcements.slice(0, 2).map((ann) => (
                <div
                  key={ann.id}
                  className="rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="gold">{ann.category}</Badge>
                    <span className="font-mono text-[11px] text-nova-navy/50 dark:text-white/50">
                      {ann.createdAt}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-nova-navy dark:text-white">
                    {ann.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-nova-navy/70 dark:text-white/70">
                    {ann.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3 ta Tezkor Karta */}
      <section className="nova-container">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Link
            href="/verify"
            className="group rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic transition hover:-translate-y-0.5 hover:border-nova-blue/35 dark:border-white/10 dark:bg-[#101B32]"
          >
            <Award className="h-6 w-6 text-nova-gold" />
            <h3 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
              Sertifikat tekshirish
            </h3>
            <p className="mt-1 text-xs text-nova-navy/65 dark:text-white/65">
              Unikal NOVA kodi orqali sertifikat haqiqiyligini tekshiring va PDF
              yuklab oling.
            </p>
          </Link>

          <Link
            href="/membership"
            className="group rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic transition hover:-translate-y-0.5 hover:border-nova-blue/35 dark:border-white/10 dark:bg-[#101B32]"
          >
            <UserPlus className="h-6 w-6 text-nova-blue dark:text-nova-gold" />
            <h3 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
              Klubga a&apos;zo bo&apos;lish
            </h3>
            <p className="mt-1 text-xs text-nova-navy/65 dark:text-white/65">
              Rasmiy NOVA a&apos;zoligiga ariza topshiring va ilmiy guruhlarga
              qo&apos;shiling.
            </p>
          </Link>

          <Link
            href="/dashboard"
            className="group rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic transition hover:-translate-y-0.5 hover:border-nova-blue/35 dark:border-white/10 dark:bg-[#101B32]"
          >
            <LayoutDashboard className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            <h3 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
              O&apos;quvchi kabineti
            </h3>
            <p className="mt-1 text-xs text-nova-navy/65 dark:text-white/65">
              Yozilgan olimpiadalaringiz, e&apos;lonlar va shaxsiy PDF
              sertifikatlaringiz.
            </p>
          </Link>
        </div>
      </section>
    </div>
  );
}
