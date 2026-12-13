"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BellPlus,
  Calendar,
  Clock,
  ExternalLink,
  Plus,
} from "lucide-react";
import { useAuth, type CalendarItem } from "@/lib/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";

const CATEGORIES: ("Barchasi" | CalendarItem["category"])[] = [
  "Barchasi",
  "Olimpiada",
  "Imtihon",
  "Xalqaro tanlov",
  "NOVA tadbiri",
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
  const target = new Date(y, m - 1, d);
  return Math.round(
    (target.getTime() - todayMidnight.getTime()) / (1000 * 60 * 60 * 24)
  );
}

function formatUzDate(dateStr: string): string {
  const months = [
    "yanvar",
    "fevral",
    "mart",
    "aprel",
    "may",
    "iyun",
    "iyul",
    "avgust",
    "sentabr",
    "oktabr",
    "noyabr",
    "dekabr",
  ];
  const [y, m, d] = dateStr.split("-").map(Number);
  if (!y || !m || !d) return dateStr;
  return `${d}-${months[m - 1] || ""}, ${y}`;
}

function buildGoogleCalendarUrl(item: CalendarItem): string {
  const compact = item.eventDate.replace(/-/g, "");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `NOVA: ${item.title}`,
    dates: `${compact}/${compact}`,
    details: item.note || `${item.category} — NOVA Imtihon va Tanlovlar Kalendari`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function EventsClient() {
  const { user, calendarItems } = useAuth();
  const [filter, setFilter] = useState<"Barchasi" | CalendarItem["category"]>(
    "Barchasi"
  );

  const filtered = useMemo(() => {
    if (filter === "Barchasi") return calendarItems;
    return calendarItems.filter((c) => c.category === filter);
  }, [calendarItems, filter]);

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/olympiad-observatory.webp"
            alt="NOVA Kalendar foni"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/95 via-[#0B1324]/75 to-[#0B1324]/25"
          />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                <Calendar className="h-3.5 w-3.5" />
                Teskari sanoq kalendari
              </span>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Imtihon va Tanlovlar Kalendari
              </h1>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">
                Milliy Sertifikat, SAT, IELTS, tuman/viloyat olimpiadalari va
                xalqaro tanlovlar sanalarini bitta joyda kuzating.
              </p>
            </div>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-nova-gold px-4 py-2 text-xs font-bold text-nova-navy transition hover:bg-nova-gold-soft"
              >
                <Plus className="h-4 w-4" />
                Yangi sana qo&apos;shish
              </Link>
            )}
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                    : "border border-nova-navy/10 bg-white text-nova-navy/75 hover:border-nova-blue/40 dark:border-white/12 dark:bg-[#101B32] dark:text-white/80"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Calendar Cards */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-10 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
            <Calendar className="mx-auto h-10 w-10 text-nova-gold" />
            <h2 className="mt-4 font-display text-xl font-extrabold text-nova-navy dark:text-white">
              Hozircha sanalar kiritilmagan
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
              Admin panel → <strong>Kalendar</strong> bo&apos;limidan imtihon va
              olimpiada sanalari qo&apos;shilishi bilan bu yerda jonli teskari
              sanoq bilan ko&apos;rinadi.
            </p>
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                <Plus className="h-4 w-4" />
                Admin panelda sana qo&apos;shish
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filtered.map((item) => {
              const daysLeft = getDaysRemaining(item.eventDate);
              const deadlineDays = item.deadlineDate
                ? getDaysRemaining(item.deadlineDate)
                : null;

              const countdownLabel =
                daysLeft < 0
                  ? "O'tib ketgan"
                  : daysLeft === 0
                  ? "Bugun!"
                  : daysLeft === 1
                  ? "Ertaga!"
                  : `${daysLeft} kun qoldi`;

              const countdownTone =
                daysLeft < 0
                  ? "bg-nova-navy/8 text-nova-navy/55 dark:bg-white/10 dark:text-white/55"
                  : daysLeft <= 7
                  ? "bg-red-50 text-red-700 border border-red-200 dark:bg-red-950/40 dark:text-red-300 dark:border-red-500/30"
                  : "bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30";

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Badge variant="gold">{item.category}</Badge>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-mono text-xs font-bold ${countdownTone}`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        {countdownLabel}
                      </span>
                    </div>

                    <h2 className="mt-3 font-display text-xl font-extrabold text-nova-navy dark:text-white">
                      {item.title}
                    </h2>

                    {item.note && (
                      <p className="mt-2 text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
                        {item.note}
                      </p>
                    )}

                    <div className="mt-4 space-y-1.5 text-xs text-nova-navy/75 dark:text-white/75">
                      <p className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                        <span>
                          <strong>O&apos;tkazilish sanasi:</strong>{" "}
                          {formatUzDate(item.eventDate)}
                        </span>
                      </p>
                      {item.deadlineDate && (
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-amber-600 dark:text-amber-300" />
                          <span>
                            <strong>Ro&apos;yxat oxirgi kuni:</strong>{" "}
                            {formatUzDate(item.deadlineDate)}
                            {deadlineDays !== null && deadlineDays >= 0
                              ? ` (${deadlineDays} kun qoldi)`
                              : ""}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-nova-navy/[0.07] pt-4 dark:border-white/10">
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Rasmiy sayt / Ro&apos;yxat
                      </a>
                    )}

                    <a
                      href={buildGoogleCalendarUrl(item)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
                    >
                      <BellPlus className="h-3.5 w-3.5 text-nova-gold" />
                      Eslatma qo&apos;shish
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
