"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Grid,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  XCircle,
} from "lucide-react";
import { useAuth, type SatAttempt } from "@/lib/auth/AuthProvider";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const SUBJECT_NAMES: Record<string, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function SatExamRoomClient({ examId }: { examId: string }) {
  const { user, loading, olympiads, registrations, satExams, satAttempts, submitSatAttempt } = useAuth();

  const exam = useMemo(
    () => satExams.find((e) => e.id === examId) || null,
    [satExams, examId]
  );

  const existingAttempt = useMemo(() => {
    if (!user || !exam) return null;
    return (
      satAttempts.find((a) => a.examId === exam.id && a.userId === user.id) ||
      null
    );
  }, [satAttempts, user, exam]);

  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [showGrid, setShowGrid] = useState(false);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [tabSwitches, setTabSwitches] = useState(0);
  const [warningMsg, setWarningMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [completedAttempt, setCompletedAttempt] = useState<SatAttempt | null>(
    null
  );

  // Refs to avoid stale closures inside timer / anti-cheat listeners
  const answersRef = useRef<Record<string, number>>({});
  const remainingRef = useRef<number>(0);
  const tabSwitchesRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);
  const lastViolationTsRef = useRef<number>(0);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    remainingRef.current = remainingSeconds;
  }, [remainingSeconds]);

  const finalizeExam = useCallback(
    async (terminatedByAnticheat: boolean, switchesCount: number) => {
      if (!exam || submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setStarted(false);

      const finalAnswers = answersRef.current;
      let score = 0;
      for (const q of exam.questions) {
        if (finalAnswers[q.id] === q.correctIndex) {
          score += 1;
        }
      }

      const totalDuration = exam.durationMinutes * 60;
      const timeSpent = Math.max(
        1,
        Math.min(totalDuration, totalDuration - remainingRef.current)
      );

      const res = await submitSatAttempt({
        examId: exam.id,
        answers: finalAnswers,
        score,
        totalQuestions: exam.questions.length,
        timeSpentSeconds: timeSpent,
        tabSwitches: switchesCount,
        terminatedByAnticheat,
      });

      setSubmitting(false);
      if (res.ok && res.attempt) {
        setCompletedAttempt(res.attempt);
      } else {
        // Still display local summary if backend rejected duplicate
        setCompletedAttempt({
          id: `local-${Date.now()}`,
          examId: exam.id,
          userId: user?.id || "local",
          studentName: user?.fullName || "O'quvchi",
          studentGrade: user?.grade || "10",
          answers: finalAnswers,
          score,
          totalQuestions: exam.questions.length,
          timeSpentSeconds: timeSpent,
          tabSwitches: switchesCount,
          terminatedByAnticheat,
          submittedAt: new Date().toLocaleString(),
        });
      }
    },
    [exam, submitSatAttempt, user]
  );

  // Countdown timer
  useEffect(() => {
    if (!started || !exam) return;
    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          void finalizeExam(false, tabSwitchesRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [started, exam, finalizeExam]);

  // Strict Anti-Cheat: visibilitychange + window blur
  useEffect(() => {
    if (!started || !exam) return;

    const handleViolation = () => {
      if (submittedRef.current) return;
      const now = Date.now();
      // Debounce duplicate blur + visibilitychange firing together
      if (now - lastViolationTsRef.current < 1500) return;
      lastViolationTsRef.current = now;

      const nextSwitches = tabSwitchesRef.current + 1;
      tabSwitchesRef.current = nextSwitches;
      setTabSwitches(nextSwitches);

      if (nextSwitches >= exam.maxTabSwitches) {
        void finalizeExam(true, nextSwitches);
      } else {
        setWarningMsg(
          `DIQQAT! Boshqa sahifa yoki ilovaga o'tdingiz (${nextSwitches}/${exam.maxTabSwitches}). Yana bir marta chiqsangiz imtihon avtomatik yakunlanadi!`
        );
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        handleViolation();
      }
    };

    const onWindowBlur = () => {
      handleViolation();
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
    };
  }, [started, exam, finalizeExam]);

  const handleStart = () => {
    if (!exam) return;
    submittedRef.current = false;
    tabSwitchesRef.current = 0;
    setTabSwitches(0);
    setWarningMsg(null);
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setRemainingSeconds(exam.durationMinutes * 60);
    setStarted(true);
  };

  if (loading) {
    return (
      <div className="nova-container py-16">
        <div className="h-52 animate-pulse rounded-3xl bg-nova-navy/10 dark:bg-white/10" />
      </div>
    );
  }

  if (!exam) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/10 dark:bg-[#101B32]">
            <ShieldAlert className="mx-auto h-10 w-10 text-nova-gold" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Test topilmadi
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Ushbu onlayn olimpiada testi o&apos;chirilgan yoki hali faollashtirilmagan.
            </p>
            <Link
              href="/olympiads"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              Olimpiadalarga qaytish
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Must be logged in
  if (!user) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/10 dark:bg-[#101B32]">
            <Lock className="mx-auto h-10 w-10 text-nova-blue dark:text-nova-gold" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              {exam.title}
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Onlayn olimpiada testini ishlash va natijangiz reytingga yozilishi uchun
              avval akkauntingizga kiring.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Kirish
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                Ro&apos;yxatdan o&apos;tish
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Registration Lock Check (if linked to an Olympiad)
  const linkedOlympiad = exam.linkedOlympiadId
    ? olympiads.find((o) => o.id === exam.linkedOlympiadId) || null
    : null;
  const isRegisteredForLinked =
    !exam.linkedOlympiadId ||
    user.role === "admin" ||
    registrations.some((r) => r.olympiadId === exam.linkedOlympiadId);

  if (!isRegisteredForLinked) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-amber-300 bg-white p-8 shadow-academic-lg dark:border-amber-500/35 dark:bg-[#101B32]">
            <Lock className="mx-auto h-10 w-10 text-amber-500" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Faqat ro&apos;yxatdan o&apos;tganlar uchun
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              <strong>{exam.title}</strong> testida qatnashish uchun avval{" "}
              <strong>
                {linkedOlympiad ? linkedOlympiad.title : "tegishli olimpiada"}
              </strong>{" "}
              uchun ro&apos;yxatdan o&apos;tgan bo&apos;lishingiz shart.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/olympiads"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Olimpiadaga ro&apos;yxatdan o&apos;tish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Result & Review screen (either just completed or previously submitted)
  const finalResult = completedAttempt || existingAttempt;
  if (finalResult && !started) {
    const pct =
      finalResult.totalQuestions > 0
        ? Math.round((finalResult.score / finalResult.totalQuestions) * 100)
        : 0;

    return (
      <section className="nova-airy-bg py-8 pb-24 sm:py-12">
        <div className="nova-container max-w-3xl space-y-6">
          {finalResult.terminatedByAnticheat && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-200">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold">
                  Imtihon Anti-Cheat tizimi tomonidan avtomatik yakunlandi!
                </p>
                <p className="mt-0.5 opacity-90">
                  Test paytida boshqa sahifa yoki ilovaga chiqib ketganingiz
                  qayd etildi ({finalResult.tabSwitches} marta). Ungacha
                  belgilangan javoblaringiz saqlandi.
                </p>
              </div>
            </div>
          )}

          {/* Score Summary Card */}
          <div className="rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                  <Trophy className="h-3.5 w-3.5" />
                  Imtihon natijasi
                </span>
                <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {exam.title}
                </h1>
                <p className="mt-1 text-xs text-white/75">
                  {finalResult.studentName} ({finalResult.studentGrade}-sinf) ·{" "}
                  Sarflangan vaqt: {formatTimer(finalResult.timeSpentSeconds)}
                </p>
              </div>

              <div className="rounded-2xl border border-nova-gold/40 bg-white/10 px-6 py-4 text-center">
                <p className="font-display text-3xl font-extrabold text-nova-gold">
                  {finalResult.score} / {finalResult.totalQuestions}
                </p>
                <p className="font-mono text-xs font-bold text-white/85">
                  {pct}% to&apos;g&apos;ri
                </p>
              </div>
            </div>
          </div>

          {/* Question-by-Question Review */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
              Savollar tahlili
            </h2>

            {exam.questions.map((q, idx) => {
              const chosen = finalResult.answers[q.id];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-nova-navy/[0.08] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-xs font-bold text-nova-blue dark:text-nova-gold">
                      Savol {idx + 1}
                    </span>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        To&apos;g&apos;ri
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                        <XCircle className="h-3.5 w-3.5" />
                        {chosen === undefined ? "Belgilanmagan" : "Xato"}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm font-semibold text-nova-navy dark:text-white">
                    {q.prompt}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isRightOpt = optIdx === q.correctIndex;
                      const isChosenOpt = optIdx === chosen;
                      let cls =
                        "border-nova-navy/10 bg-[#F5F6FA] text-nova-navy/80 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/80";
                      if (isRightOpt) {
                        cls =
                          "border-emerald-400 bg-emerald-50 font-bold text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-200";
                      } else if (isChosenOpt && !isRightOpt) {
                        cls =
                          "border-red-400 bg-red-50 font-bold text-red-800 dark:border-red-500/50 dark:bg-red-950/40 dark:text-red-200";
                      }
                      return (
                        <div
                          key={optIdx}
                          className={`rounded-xl border px-3.5 py-2 text-xs ${cls}`}
                        >
                          <span className="mr-2 font-mono font-bold">
                            {OPTION_LETTERS[optIdx]}.
                          </span>
                          {opt}
                        </div>
                      );
                    })}
                  </div>

                  {q.explanation && (
                    <p className="mt-3 rounded-xl bg-nova-blue/5 px-3.5 py-2 text-xs text-nova-navy/80 dark:bg-nova-gold/10 dark:text-white/80">
                      <strong className="text-nova-blue dark:text-nova-gold">
                        Izoh:{" "}
                      </strong>
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex justify-center pt-2">
            <Link
              href="/olympiads"
              className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
            >
              <ArrowLeft className="h-4 w-4" />
              Olimpiadalarga qaytish
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Pre-exam briefing screen
  if (!started) {
    return (
      <section className="nova-airy-bg py-10 pb-24 sm:py-14">
        <div className="nova-container max-w-2xl space-y-6">
          <div className="rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
              Onlayn Olimpiada Rejimi
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {exam.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-3 text-xs text-white/80">
              <span className="rounded-full bg-white/10 px-3 py-1">
                Fan: {SUBJECT_NAMES[exam.subjectSlug] || exam.subjectSlug}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Savollar: {exam.questions.length} ta
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Vaqt: {exam.durationMinutes} daqiqa
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-amber-300 bg-amber-50 p-6 dark:border-amber-500/35 dark:bg-amber-950/30">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="space-y-2 text-xs text-amber-950 dark:text-amber-100 sm:text-sm">
                <p className="font-display text-base font-extrabold">
                  Qattiq Anti-Cheat qoidalari
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  <li>
                    Imtihon boshlangach{" "}
                    <strong>
                      boshqa saytga, boshqa tabga yoki boshqa ilovaga o&apos;tish
                      taqiqlanadi
                    </strong>
                    .
                  </li>
                  <li>
                    {exam.maxTabSwitches === 1 ? (
                      <strong>
                        Boshqa oynaga 1 marta chiqib ketsangiz ham imtihon
                        darhol avtomatik yakunlanadi!
                      </strong>
                    ) : (
                      <>
                        Boshqa oynaga chiqsangiz ogohlantirish olasiz;{" "}
                        <strong>
                          {exam.maxTabSwitches}-martasida imtihon avtomatik
                          yakunlanadi.
                        </strong>
                      </>
                    )}
                  </li>
                  <li>
                    Har bir o&apos;quvchiga faqat <strong>1 marta</strong>{" "}
                    topshirish ruxsat etiladi.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/olympiads"
              className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-white px-5 py-3 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Ortga
            </Link>

            <button
              type="button"
              onClick={handleStart}
              disabled={exam.questions.length === 0}
              className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-7 py-3.5 text-sm font-bold text-white shadow-academic transition hover:bg-nova-navy disabled:opacity-50 dark:bg-nova-gold dark:text-nova-navy"
            >
              <ShieldCheck className="h-4 w-4" />
              Qoidalarga roziman — Imtihonni boshlash
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Active Digital SAT Exam Room
  const currentQ = exam.questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const isLowTime = remainingSeconds <= 300;

  return (
    <section
      className="min-h-[82vh] select-none bg-[#F5F6FA] py-4 pb-24 dark:bg-[#0B1324]"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="nova-container max-w-3xl space-y-4">
        {/* Bluebook Top Exam Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0B1324] px-4 py-3 text-white shadow-academic dark:border dark:border-white/10">
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-extrabold sm:text-base">
              {exam.title}
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Anti-Cheat faol ({tabSwitches}/{exam.maxTabSwitches})
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-sm font-extrabold ${
                isLowTime
                  ? "animate-pulse bg-red-600 text-white"
                  : "bg-white/10 text-nova-gold"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTimer(remainingSeconds)}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (
                  window.confirm(
                    `Imtihonni yakunlaysizmi? (${answeredCount}/${exam.questions.length} savol belgilangan)`
                  )
                ) {
                  void finalizeExam(false, tabSwitchesRef.current);
                }
              }}
              className="rounded-full bg-nova-gold px-4 py-1.5 text-xs font-bold text-nova-navy transition hover:bg-nova-gold-soft disabled:opacity-60"
            >
              Yakunlash
            </button>
          </div>
        </div>

        {/* Warning Banner (when maxTabSwitches > 1) */}
        {warningMsg && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-red-400 bg-red-50 px-4 py-3 text-xs font-bold text-red-700 dark:border-red-500/50 dark:bg-red-950/60 dark:text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{warningMsg}</span>
          </div>
        )}

        {/* Active Question Card */}
        {currentQ && (
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-nova-navy/10 pb-3 dark:border-white/10">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-nova-navy font-mono text-xs font-extrabold text-white dark:bg-nova-gold dark:text-nova-navy">
                  {currentIndex + 1}
                </span>
                <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                  Jami {exam.questions.length} ta savoldan
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQ.id]: !prev[currentQ.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold transition ${
                  flagged[currentQ.id]
                    ? "border-nova-gold bg-nova-gold/20 text-nova-navy dark:text-nova-gold"
                    : "border-nova-navy/15 text-nova-navy/65 hover:border-nova-gold dark:border-white/15 dark:text-white/65"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {flagged[currentQ.id] ? "Belgilangan" : "Belgilab qo'yish"}
              </button>
            </div>

            <div className="mt-5 whitespace-pre-line text-base font-semibold leading-relaxed text-nova-navy dark:text-white sm:text-lg">
              {currentQ.prompt}
            </div>

            <div className="mt-6 space-y-3">
              {currentQ.options.map((opt, optIdx) => {
                const selected = answers[currentQ.id] === optIdx;
                return (
                  <button
                    key={optIdx}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: optIdx,
                      }))
                    }
                    className={`flex w-full items-center gap-3.5 rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-nova-blue bg-nova-blue/10 ring-2 ring-nova-blue/25 dark:border-nova-gold dark:bg-nova-gold/15 dark:ring-nova-gold/25"
                        : "border-nova-navy/12 bg-[#F5F6FA] hover:border-nova-blue/50 dark:border-white/12 dark:bg-white/[0.04] dark:hover:border-nova-gold/50"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-extrabold ${
                        selected
                          ? "border-nova-blue bg-nova-blue text-white dark:border-nova-gold dark:bg-nova-gold dark:text-nova-navy"
                          : "border-nova-navy/25 text-nova-navy dark:border-white/25 dark:text-white"
                      }`}
                    >
                      {OPTION_LETTERS[optIdx]}
                    </span>
                    <span className="text-sm font-medium text-nova-navy dark:text-white">
                      {opt}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Question Map Drawer */}
        {showGrid && (
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
            <p className="mb-3 text-xs font-bold text-nova-navy dark:text-white">
              Savollar xaritasi ({answeredCount}/{exam.questions.length}{" "}
              belgilangan)
            </p>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {exam.questions.map((q, idx) => {
                const isAns = answers[q.id] !== undefined;
                const isFlag = Boolean(flagged[q.id]);
                const isCurr = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowGrid(false);
                    }}
                    className={`relative flex h-10 items-center justify-center rounded-xl font-mono text-xs font-bold transition ${
                      isCurr
                        ? "ring-2 ring-nova-blue dark:ring-nova-gold"
                        : ""
                    } ${
                      isAns
                        ? "bg-nova-navy text-white dark:bg-nova-gold dark:text-nova-navy"
                        : "border border-nova-navy/15 bg-[#F5F6FA] text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                    }`}
                  >
                    {idx + 1}
                    {isFlag && (
                      <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Bottom Bluebook Navigation Bar */}
        <div className="flex items-center justify-between gap-2 rounded-2xl border border-nova-navy/10 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-[#101B32]">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 px-4 py-2 text-xs font-bold text-nova-navy transition hover:bg-[#F5F6FA] disabled:opacity-40 dark:border-white/15 dark:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Oldingi
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((g) => !g)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6FA] px-4 py-2 font-mono text-xs font-bold text-nova-navy dark:bg-white/10 dark:text-white"
          >
            <Grid className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
            {currentIndex + 1} / {exam.questions.length}
          </button>

          {currentIndex < exam.questions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((i) =>
                  Math.min(exam.questions.length - 1, i + 1)
                )
              }
              className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-5 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
            >
              Keyingi
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (
                  window.confirm(
                    `Imtihonni yakunlaysizmi? (${answeredCount}/${exam.questions.length} savol belgilangan)`
                  )
                ) {
                  void finalizeExam(false, tabSwitchesRef.current);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-5 py-2 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:opacity-60"
            >
              Topshirish
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
