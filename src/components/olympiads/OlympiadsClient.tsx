"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Clock,
  GraduationCap,
  Lock,
  ArrowRight,
  Plus,
  ShieldCheck,
  Trophy,
  X,
} from "lucide-react";
import { useAuth, type LiveOlympiadItem } from "@/lib/auth/AuthProvider";
import {
  evaluateAttempt,
  formatPoints,
  getAnswerRevealStatus,
  getExamTimeStatus,
  isShortAnswerQuestion,
} from "@/lib/exams/scoring";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const SUBJECT_LABELS: Record<SubjectSlug | "all", string> = {
  all: "Barchasi",
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function OlympiadsClient() {
  const {
    user,
    olympiads,
    satExams,
    satAttempts,
    registrations,
    registerOlympiad,
    unregisterOlympiad,
  } = useAuth();
  const [subjectFilter, setSubjectFilter] = useState<SubjectSlug | "all">(
    "all"
  );
  const [busyId, setBusyId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (subjectFilter === "all") return olympiads;
    return olympiads.filter((o) => o.subjectSlug === subjectFilter);
  }, [olympiads, subjectFilter]);

  const registeredIds = useMemo(
    () => new Set(registrations.map((r) => r.olympiadId)),
    [registrations]
  );

  const handleToggleRegister = async (item: LiveOlympiadItem) => {
    setFeedback(null);
    setBusyId(item.id);
    if (registeredIds.has(item.id)) {
      await unregisterOlympiad(item.id);
      setFeedback(`"${item.title}" ro'yxatidan chiqdingiz.`);
    } else {
      const res = await registerOlympiad({
        olympiadId: item.id,
        olympiadTitle: item.title,
        subjectSlug: item.subjectSlug,
        gradeCategory: item.gradeCategory,
      });
      if (!res.ok) {
        setFeedback(res.error || "Ro'yxatdan o'tishda xatolik yuz berdi.");
      } else {
        setFeedback(`"${item.title}" olimpiadasiga muvaffaqiyatli yozildingiz!`);
      }
    }
    setBusyId(null);
  };

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/olympiad-observatory.webp"
            alt="NOVA Olimpiadalar foni"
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
                <Trophy className="h-3.5 w-3.5" />
                NOVA Olimpiadalari
              </span>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Maktab fan olimpiadalari
              </h1>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">
                O&apos;zingizga mos fanni tanlang va bir tugma bilan olimpiadaga
                yoziling.
              </p>
            </div>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-nova-gold px-4 py-2 text-xs font-bold text-nova-navy transition hover:bg-nova-gold-soft"
              >
                <Plus className="h-4 w-4" />
                Yangi olimpiada qo&apos;shish
              </Link>
            )}
          </div>
        </div>

        {/* Digital SAT Online Exams */}
        {satExams.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-nova-navy dark:text-white">
                <ShieldCheck className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
                Onlayn Testlar
              </h2>
              <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                Anti-Cheat faol
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {satExams
                .filter(
                  (e) =>
                    subjectFilter === "all" || e.subjectSlug === subjectFilter
                )
                .map((exam) => {
                  const myAttempt = user
                    ? satAttempts.find(
                        (a) => a.examId === exam.id && a.userId === user.id
                      )
                    : null;
                  const myEval = myAttempt ? evaluateAttempt(exam, myAttempt) : null;
                  const nowMs = Date.now();
                  const timeSt = getExamTimeStatus(exam, nowMs);
                  const revSt = getAnswerRevealStatus(exam, nowMs);
                  const writtenCount = exam.questions.filter((q) =>
                    isShortAnswerQuestion(q)
                  ).length;
                  const requiresReg = Boolean(exam.linkedOlympiadId);
                  const passesReg =
                    !requiresReg ||
                    user?.role === "admin" ||
                    (exam.linkedOlympiadId
                      ? registeredIds.has(exam.linkedOlympiadId)
                      : false);
                  const passesWhitelist =
                    !exam.requireWhitelist ||
                    user?.role === "admin" ||
                    Boolean(myAttempt) ||
                    (user ? exam.allowedUserIds.includes(user.id) : false);
                  const canAccess = passesReg && passesWhitelist;
                  return (
                    <div
                      key={exam.id}
                      className="flex flex-col justify-between gap-4 rounded-3xl border border-nova-blue/20 bg-white p-5 shadow-academic dark:border-nova-gold/25 dark:bg-[#101B32]"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <Badge variant="gold">
                            {SUBJECT_LABELS[exam.subjectSlug]}
                          </Badge>
                          <span className="font-mono text-xs font-bold text-nova-navy/65 dark:text-white/65">
                            {exam.questions.length} savol
                            {writtenCount > 0 ? ` (${writtenCount} yozma)` : ""} ·{" "}
                            {exam.durationMinutes} daq
                          </span>
                        </div>
                        <h3 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
                          {exam.title}
                        </h3>
                        <p className="text-xs text-nova-navy/65 dark:text-white/65">
                          {exam.gradeCategory} ·{" "}
                          {exam.maxTabSwitches === 1
                            ? "Qattiq Anti-Cheat (1 marta chiqsa yakunlanadi)"
                            : `Anti-Cheat (${exam.maxTabSwitches} marta)`}
                        </p>
                        {exam.requireWhitelist ? (
                          <p className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/40 dark:text-nova-gold">
                            <Lock className="h-3 w-3" />
                            Xona yo&apos;qlamasi / Finalchilar ({exam.allowedUserIds.length})
                          </p>
                        ) : requiresReg ? (
                          <p className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:bg-amber-950/40 dark:text-nova-gold">
                            <Lock className="h-3 w-3" />
                            Faqat ro&apos;yxatdan o&apos;tganlar uchun
                          </p>
                        ) : null}
                      </div>

                      <Link
                        href={`/exams/${exam.id}`}
                        className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                          myAttempt
                            ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300"
                            : !canAccess
                            ? "border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-500/40 dark:bg-amber-950/40 dark:text-nova-gold"
                            : "bg-nova-blue text-white hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                        }`}
                      >
                        {myAttempt && myEval
                          ? myAttempt.terminatedByAnticheat && !revSt.revealed
                            ? "Anti-Cheat to'xtatgan — Ruxsat kutilmoqda"
                            : !revSt.revealed
                            ? "Topshirilgan — Yechimlar kutilmoqda"
                            : myEval.hasWeightedPoints
                            ? `Natijani ko'rish (${formatPoints(myEval.earnedPoints)}/${formatPoints(myEval.maxPoints)} ball)`
                            : `Natijani ko'rish (${myEval.correctCount}/${myEval.totalQuestions})`
                          : !passesWhitelist
                          ? "Xonada tasdiqlanish / Finalchilar qulfi"
                          : !passesReg
                          ? "Avval olimpiadaga ro'yxatdan o'ting"
                          : timeSt.state === "upcoming"
                          ? "Tez orada boshlanadi"
                          : timeSt.state === "ended"
                          ? "Imtihon yakunlangan"
                          : "Testni boshlash"}
                        {canAccess || myAttempt ? (
                          <ArrowRight className="h-3.5 w-3.5" />
                        ) : (
                          <Lock className="h-3.5 w-3.5" />
                        )}
                      </Link>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Subject Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {(
            ["all", "mathematics", "physics", "english", "programming"] as const
          ).map((slug) => {
            const active = subjectFilter === slug;
            return (
              <button
                key={slug}
                type="button"
                onClick={() => setSubjectFilter(slug)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                    : "border border-nova-navy/10 bg-white text-nova-navy/75 hover:border-nova-blue/40 dark:border-white/12 dark:bg-[#101B32] dark:text-white/80"
                }`}
              >
                {SUBJECT_LABELS[slug]}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {feedback}
            </span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Yopish"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* List or Empty State */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-10 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
            <Trophy className="mx-auto h-10 w-10 text-nova-gold" />
            <h2 className="mt-4 font-display text-xl font-extrabold text-nova-navy dark:text-white">
              Hozircha olimpiadalar qo&apos;shilmagan
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
              Admin paneldan yangi olimpiada yaratilishi bilan u darhol shu
              sahifada ko&apos;rinadi va o&apos;quvchilar ro&apos;yxatdan
              o&apos;ta oladi.
            </p>
            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                <Plus className="h-4 w-4" />
                Admin panelda olimpiada qo&apos;shish
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((item) => {
              const isRegistered = registeredIds.has(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <SubjectSticker subject={item.subjectSlug} size="sm" />
                        <Badge variant="blue">
                          {SUBJECT_LABELS[item.subjectSlug]}
                        </Badge>
                      </div>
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

                    <h2 className="mt-4 font-display text-xl font-extrabold text-nova-navy dark:text-white">
                      {item.title}
                    </h2>

                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
                        {item.description}
                      </p>
                    )}

                    <div className="mt-4 space-y-2 text-xs text-nova-navy/70 dark:text-white/70">
                      <p className="flex items-center gap-2">
                        <GraduationCap className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                        <span>
                          <strong>Sinflar:</strong> {item.gradeCategory}-sinf
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                        <span>
                          <strong>Sana:</strong> {item.scheduleLabel}
                        </span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                        <span>
                          <strong>Format:</strong> {item.formatLabel}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-nova-navy/[0.07] pt-4 dark:border-white/10">
                    <span className="text-xs text-nova-navy/55 dark:text-white/55">
                      Oxirgi muddat: <strong>{item.deadlineLabel}</strong>
                    </span>

                    {!user ? (
                      <Link
                        href="/login"
                        className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                      >
                        Yozilish uchun kiring
                      </Link>
                    ) : item.status === "Yakunlangan" ? (
                      <span className="rounded-full bg-nova-navy/10 px-4 py-2 text-xs font-bold text-nova-navy/60 dark:bg-white/10 dark:text-white/60">
                        Yakunlangan
                      </span>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleToggleRegister(item)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition disabled:opacity-60 ${
                          isRegistered
                            ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                            : "bg-nova-blue text-white hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                        }`}
                      >
                        {isRegistered ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Yozilgansiz
                          </>
                        ) : (
                          "Ro'yxatdan o'tish"
                        )}
                      </button>
                    )}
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
