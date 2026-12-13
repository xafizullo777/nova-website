"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  Eye,
  Flag,
  Grid,
  KeyRound,
  Lock,
  Maximize2,
  PenLine,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trophy,
  UserCheck,
  XCircle,
} from "lucide-react";
import {
  useAuth,
  type SatAnswerValue,
  type SatAttempt,
} from "@/lib/auth/AuthProvider";
import {
  evaluateAttempt,
  evaluateExamAnswers,
  formatCountdownHMS,
  formatPoints,
  getAnswerRevealStatus,
  getExamTimeStatus,
  getQuestionPoints,
  isQuestionAnswered,
  isQuestionCorrect,
  isShortAnswerQuestion,
  prepareExamPresentation,
} from "@/lib/exams/scoring";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

const SUBJECT_NAMES: Record<string, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

interface PersistedExamSession {
  startedAtMs: number;
  deadlineMs: number;
  initialDurationSec: number;
  answers: Record<string, SatAnswerValue>;
  flagged: Record<string, boolean>;
  tabSwitches: number;
  currentIndex: number;
}

function getSessionStorageKey(examId: string, userId: string): string {
  return `nova_v94_exam_session_${examId}_${userId}`;
}

function readPersistedSession(key: string): PersistedExamSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedExamSession;
    if (
      typeof parsed?.deadlineMs !== "number" ||
      typeof parsed?.startedAtMs !== "number"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writePersistedSession(key: string, data: PersistedExamSession): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}

function clearPersistedSession(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore
  }
}

function formatTimer(seconds: number): string {
  const s = Math.max(0, seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function formatLocalDateTime(isoOrMs: string | number): string {
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function displayPrimaryAnswer(raw?: string): string {
  if (!raw) return "";
  return raw.split("|")[0]?.trim() || raw.trim();
}

export function SatExamRoomClient({ examId }: { examId: string }) {
  const {
    user,
    loading,
    olympiads,
    registrations,
    satExams,
    satAttempts,
    submitSatAttempt,
  } = useAuth();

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

  const examMeta = useMemo(() => {
    if (!exam) {
      return {
        mcqCount: 0,
        writtenCount: 0,
        maxPoints: 0,
        hasWeightedPoints: false,
      };
    }
    let mcqCount = 0;
    let writtenCount = 0;
    let maxPoints = 0;
    let hasWeightedPoints = false;
    for (const q of exam.questions) {
      if (isShortAnswerQuestion(q)) writtenCount += 1;
      else mcqCount += 1;
      const pts = getQuestionPoints(q);
      if (Math.abs(pts - 1) > 1e-6) hasWeightedPoints = true;
      maxPoints += pts;
    }
    return {
      mcqCount,
      writtenCount,
      maxPoints: Math.round(maxPoints * 100) / 100,
      hasWeightedPoints,
    };
  }, [exam]);

  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [started, setStarted] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState<string | null>(null);
  const [adminPreviewAnswers, setAdminPreviewAnswers] = useState(false);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, SatAnswerValue>>({});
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
  const answersRef = useRef<Record<string, SatAnswerValue>>({});
  const remainingRef = useRef<number>(0);
  const initialDurationRef = useRef<number>(0);
  const startedAtMsRef = useRef<number>(0);
  const deadlineMsRef = useRef<number>(0);
  const tabSwitchesRef = useRef<number>(0);
  const submittedRef = useRef<boolean>(false);
  const lastViolationTsRef = useRef<number>(0);
  const enteredFullscreenRef = useRef<boolean>(false);
  const sessionCheckedRef = useRef<boolean>(false);

  const sessionKey = useMemo(
    () => (exam && user ? getSessionStorageKey(exam.id, user.id) : null),
    [exam, user]
  );

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    remainingRef.current = remainingSeconds;
  }, [remainingSeconds]);

  // Live 1-second clock for schedule countdown & 1-hour delayed reveal countdown
  useEffect(() => {
    if (started) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [started]);

  const presentedQuestions = useMemo(() => {
    if (!exam) return [];
    const seed = `${exam.id}:${user?.id || "anon"}`;
    return prepareExamPresentation(exam.questions, exam.shuffleQuestions, seed);
  }, [exam, user?.id]);

  const finalizeExam = useCallback(
    async (terminatedByAnticheat: boolean, switchesCount: number) => {
      if (!exam || submittedRef.current) return;
      submittedRef.current = true;
      setSubmitting(true);
      setStarted(false);

      if (sessionKey) {
        clearPersistedSession(sessionKey);
      }

      if (typeof document !== "undefined" && document.fullscreenElement) {
        try {
          await document.exitFullscreen();
        } catch {
          // Ignore fullscreen exit failure
        }
      }

      const finalAnswers = answersRef.current;
      const evalRes = evaluateExamAnswers(exam, finalAnswers);

      const totalDuration =
        initialDurationRef.current || exam.durationMinutes * 60;
      const elapsedFromClock =
        startedAtMsRef.current > 0
          ? Math.round((Date.now() - startedAtMsRef.current) / 1000)
          : totalDuration - remainingRef.current;
      const timeSpent = Math.max(
        1,
        Math.min(totalDuration, elapsedFromClock)
      );

      const res = await submitSatAttempt({
        examId: exam.id,
        answers: finalAnswers,
        score: evalRes.correctCount,
        totalQuestions: exam.questions.length,
        timeSpentSeconds: timeSpent,
        tabSwitches: switchesCount,
        terminatedByAnticheat,
      });

      setSubmitting(false);
      if (res.ok && res.attempt) {
        setCompletedAttempt(res.attempt);
      } else {
        setCompletedAttempt({
          id: `local-${Date.now()}`,
          examId: exam.id,
          userId: user?.id || "local",
          studentName: user?.fullName || "O'quvchi",
          studentGrade: user?.grade || "10",
          answers: finalAnswers,
          score: evalRes.correctCount,
          totalQuestions: exam.questions.length,
          timeSpentSeconds: timeSpent,
          tabSwitches: switchesCount,
          terminatedByAnticheat,
          submittedAt: new Date().toLocaleString(),
        });
      }
    },
    [exam, sessionKey, submitSatAttempt, user]
  );

  // Anti-Refresh Recovery: restore active session if student pressed F5/Reload
  useEffect(() => {
    if (!sessionKey || !exam || !user || sessionCheckedRef.current) return;
    if (existingAttempt || completedAttempt) {
      clearPersistedSession(sessionKey);
      sessionCheckedRef.current = true;
      return;
    }

    const saved = readPersistedSession(sessionKey);
    sessionCheckedRef.current = true;
    if (!saved) return;

    const remSec = Math.floor((saved.deadlineMs - Date.now()) / 1000);
    answersRef.current = saved.answers || {};
    tabSwitchesRef.current = saved.tabSwitches || 0;
    startedAtMsRef.current = saved.startedAtMs;
    deadlineMsRef.current = saved.deadlineMs;
    initialDurationRef.current =
      saved.initialDurationSec || exam.durationMinutes * 60;

    setAnswers(saved.answers || {});
    setFlagged(saved.flagged || {});
    setTabSwitches(saved.tabSwitches || 0);
    setCurrentIndex(
      Math.min(Math.max(0, saved.currentIndex || 0), Math.max(0, exam.questions.length - 1))
    );

    if (remSec <= 0) {
      void finalizeExam(false, saved.tabSwitches || 0);
    } else {
      setRemainingSeconds(remSec);
      setStarted(true);
    }
  }, [sessionKey, exam, user, existingAttempt, completedAttempt, finalizeExam]);

  // Persist active exam session to localStorage so F5 cannot reset timer or answers
  useEffect(() => {
    if (!started || !sessionKey || deadlineMsRef.current <= 0) return;
    writePersistedSession(sessionKey, {
      startedAtMs: startedAtMsRef.current,
      deadlineMs: deadlineMsRef.current,
      initialDurationSec: initialDurationRef.current,
      answers,
      flagged,
      tabSwitches,
      currentIndex,
    });
  }, [started, sessionKey, answers, flagged, tabSwitches, currentIndex]);

  // Countdown timer synced to absolute deadlineMs
  useEffect(() => {
    if (!started || !exam) return;
    const interval = setInterval(() => {
      const rem = Math.ceil((deadlineMsRef.current - Date.now()) / 1000);
      if (rem <= 0) {
        clearInterval(interval);
        setRemainingSeconds(0);
        void finalizeExam(false, tabSwitchesRef.current);
      } else {
        setRemainingSeconds(rem);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [started, exam, finalizeExam]);

  // Maximum Anti-Cheat: visibilitychange + window blur + fullscreen exit + keyboard/clipboard lockdown
  useEffect(() => {
    if (!started || !exam) return;

    const handleViolation = (reasonLabel?: string) => {
      if (submittedRef.current) return;
      const now = Date.now();
      if (now - lastViolationTsRef.current < 1500) return;
      lastViolationTsRef.current = now;

      const nextSwitches = tabSwitchesRef.current + 1;
      tabSwitchesRef.current = nextSwitches;
      setTabSwitches(nextSwitches);

      if (nextSwitches >= exam.maxTabSwitches) {
        void finalizeExam(true, nextSwitches);
      } else {
        setWarningMsg(
          `DIQQAT! ${
            reasonLabel || "Boshqa sahifa yoki ilovaga o'tdingiz"
          } (${nextSwitches}/${exam.maxTabSwitches}). Yana bir marta takrorlansa imtihon avtomatik to'xtatiladi!`
        );
      }
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        handleViolation("Boshqa tab yoki ilovaga o'tdingiz");
      }
    };

    const onWindowBlur = () => {
      handleViolation("Imtihon oynasidan chiqdingiz");
    };

    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        enteredFullscreenRef.current = true;
      } else if (enteredFullscreenRef.current) {
        handleViolation("To'liq ekran (Fullscreen) rejimidan chiqdingiz");
      }
    };

    const onBlockClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const ctrl = e.ctrlKey || e.metaKey;
      const blockedCombo =
        e.key === "F12" ||
        e.key === "PrintScreen" ||
        (ctrl && ["c", "x", "v", "u", "p", "s"].includes(key)) ||
        (ctrl && e.shiftKey && ["i", "j", "c"].includes(key));
      if (blockedCombo) {
        e.preventDefault();
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (!submittedRef.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("blur", onWindowBlur);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("copy", onBlockClipboard);
    document.addEventListener("cut", onBlockClipboard);
    document.addEventListener("paste", onBlockClipboard);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("blur", onWindowBlur);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("copy", onBlockClipboard);
      document.removeEventListener("cut", onBlockClipboard);
      document.removeEventListener("paste", onBlockClipboard);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [started, exam, finalizeExam]);

  const handleStart = () => {
    if (!exam || !user) return;
    setPinError(null);

    if (exam.accessCode && user.role !== "admin") {
      if (
        pinInput.trim().toLowerCase() !== exam.accessCode.trim().toLowerCase()
      ) {
        setPinError("Kirish kodi (PIN) noto'g'ri. Qayta tekshiring.");
        return;
      }
    }

    const currentTimeStatus = getExamTimeStatus(exam, Date.now());
    if (currentTimeStatus.state !== "open" && user.role !== "admin") {
      return;
    }

    const baseDuration = exam.durationMinutes * 60;
    const cappedDuration =
      currentTimeStatus.secondsUntilEnd !== null && user.role !== "admin"
        ? Math.max(10, Math.min(baseDuration, currentTimeStatus.secondsUntilEnd))
        : baseDuration;

    const now = Date.now();
    submittedRef.current = false;
    tabSwitchesRef.current = 0;
    enteredFullscreenRef.current = false;
    startedAtMsRef.current = now;
    deadlineMsRef.current = now + cappedDuration * 1000;
    initialDurationRef.current = cappedDuration;

    setTabSwitches(0);
    setWarningMsg(null);
    setAnswers({});
    setFlagged({});
    setCurrentIndex(0);
    setRemainingSeconds(cappedDuration);
    setStarted(true);

    // Attempt fullscreen on supported desktop browsers
    if (
      typeof document !== "undefined" &&
      document.documentElement.requestFullscreen
    ) {
      document.documentElement.requestFullscreen().catch(() => {
        // Gracefully continue if browser denies fullscreen (e.g. mobile)
      });
    }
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

  // 1. Must be logged in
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

  // 2. Room Check-In / Stage-2 Finalist Whitelist Lock (blocks outsiders & non-finalists!)
  const isWhitelisted =
    !exam.requireWhitelist ||
    user.role === "admin" ||
    Boolean(existingAttempt) ||
    exam.allowedUserIds.includes(user.id);

  if (!isWhitelisted) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-amber-300 bg-white p-8 shadow-academic-lg dark:border-amber-500/35 dark:bg-[#101B32]">
            <Lock className="mx-auto h-10 w-10 text-amber-500" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Xona yo&apos;qlamasi / Finalchilar qulfi
            </h1>
            <p className="mt-2 text-sm text-nova-navy/75 dark:text-white/75">
              <strong>{exam.title}</strong> faqat imtihon xonasida Admin
              tomonidan tasdiqlangan (yoki 1-bosqichdan saralangan)
              ishtirokchilar uchun ochiq.
            </p>
            <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
              Agar hozir imtihon xonasida o&apos;tirgan bo&apos;lsangiz, Admin
              ismingizni tasdiqlagach pastdagi tugmani bosing.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/olympiads"
                className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 px-5 py-2.5 text-xs font-bold text-nova-navy dark:border-white/15 dark:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
                Ortga
              </Link>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                <RefreshCw className="h-4 w-4" />
                Holatni tekshirish (Yangilash)
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 3. Approved NOVA Member Lock
  if (
    exam.requireApprovedMember &&
    user.role !== "admin" &&
    user.membershipStatus !== "approved"
  ) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-amber-300 bg-white p-8 shadow-academic-lg dark:border-amber-500/35 dark:bg-[#101B32]">
            <UserCheck className="mx-auto h-10 w-10 text-amber-500" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Faqat tasdiqlangan NOVA a&apos;zolari uchun
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              <strong>{exam.title}</strong> testida qatnashish uchun akkauntingiz
              Admin tomonidan tasdiqlangan bo&apos;lishi shart.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                A&apos;zolik holatini ko&apos;rish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 4. Olympiad Registration Lock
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

  const timeStatus = getExamTimeStatus(exam, nowMs);
  const revealStatus = getAnswerRevealStatus(exam, nowMs);
  const canShowAnswers =
    revealStatus.revealed || (user.role === "admin" && adminPreviewAnswers);

  // 5. Result / Locked-Waiting Screen
  const finalResult = completedAttempt || existingAttempt;
  if (finalResult && !started) {
    const evalResult = evaluateAttempt(exam, finalResult);
    const totalAnswered = exam.questions.filter((q) =>
      isQuestionAnswered(q, finalResult.answers[q.id])
    ).length;

    if (!canShowAnswers) {
      return (
        <section className="nova-airy-bg py-10 pb-24 sm:py-14">
          <div className="nova-container max-w-2xl space-y-6">
            {finalResult.terminatedByAnticheat ? (
              <div className="rounded-3xl border border-red-300 bg-white p-6 shadow-academic-lg dark:border-red-500/40 dark:bg-[#101B32] sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-950/60 dark:text-red-300">
                    <ShieldAlert className="h-6 w-6" />
                  </div>
                  <div className="space-y-2">
                    <span className="inline-flex rounded-full bg-red-100 px-3 py-0.5 text-[11px] font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                      Anti-Cheat to&apos;xtatdi ({finalResult.tabSwitches} marta)
                    </span>
                    <h1 className="font-display text-xl font-extrabold text-nova-navy dark:text-white sm:text-2xl">
                      Imtihon vaqtincha bloklandi
                    </h1>
                    <p className="text-xs leading-relaxed text-nova-navy/75 dark:text-white/75 sm:text-sm">
                      Test paytida boshqa sahifa, ilova yoki to&apos;liq ekrandan
                      chiqib ketganingiz qayd etildi. Xavfsizlik sababli
                      to&apos;g&apos;ri javoblar ko&apos;rsatilmaydi.
                    </p>
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900 dark:border-amber-500/30 dark:bg-amber-950/30 dark:text-amber-100">
                      <strong>Bilmasdan chiqib ketdingizmi?</strong> Admin&apos;ga
                      murojaat qiling. Admin qayta ruxsat bergach, pastdagi
                      tugmani bosib testni qaytadan boshlashingiz mumkin.
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/olympiads"
                    className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 px-5 py-2.5 text-xs font-bold text-nova-navy dark:border-white/15 dark:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Olimpiadalarga qaytish
                  </Link>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-xs font-bold text-white shadow-academic transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                  >
                    <RefreshCw className="h-4 w-4" />
                    Ruxsatni tekshirish (Yangilash)
                  </button>
                </div>
              </div>
            ) : (
              <div className="rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Javoblar qabul qilindi
                </span>
                <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {exam.title}
                </h1>
                <p className="mt-2 text-xs text-white/75 sm:text-sm">
                  {finalResult.studentName} ({finalResult.studentGrade}-sinf) ·{" "}
                  Belgilangan savollar: {totalAnswered}/{exam.questions.length} ·{" "}
                  Sarflangan vaqt: {formatTimer(finalResult.timeSpentSeconds)}
                </p>

                <div className="mt-5 rounded-2xl border border-nova-gold/30 bg-white/10 p-4 text-xs text-white/90 sm:text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-nova-gold" />
                    <div className="space-y-1">
                      <p className="font-bold text-nova-gold">
                        Natija va yechimlar xavfsizlik sababli yopiq
                      </p>
                      {revealStatus.revealAtMs &&
                      revealStatus.secondsUntilReveal !== null ? (
                        <>
                          <p className="text-white/80">
                            To&apos;g&apos;ri javoblar va yechimlar imtihon
                            tugaganidan{" "}
                            <strong>
                              {exam.revealDelayMinutes === 60
                                ? "1 soat"
                                : `${exam.revealDelayMinutes} daqiqa`}
                            </strong>{" "}
                            o&apos;tib ({formatLocalDateTime(revealStatus.revealAtMs)}{" "}
                            da) avtomatik ochiladi.
                          </p>
                          <p className="pt-1 font-mono text-base font-extrabold text-nova-gold">
                            Ochilishiga:{" "}
                            {formatCountdownHMS(revealStatus.secondsUntilReveal)}
                          </p>
                        </>
                      ) : (
                        <p className="text-white/80">
                          To&apos;g&apos;ri javoblar, ball va tahlil barcha
                          o&apos;quvchilar topshirib bo&apos;lgach Admin
                          tomonidan e&apos;lon qilinadi.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href="/olympiads"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-white/20"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Olimpiadalarga qaytish
                  </Link>
                  {user.role === "admin" && (
                    <button
                      type="button"
                      onClick={() => setAdminPreviewAnswers(true)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-4 py-2.5 text-xs font-bold text-nova-navy"
                    >
                      <Eye className="h-4 w-4" />
                      Admin: Javoblarni ko&apos;rish
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </section>
      );
    }

    // Full Result & Review Screen (after delay or Admin manual reveal)
    return (
      <section className="nova-airy-bg py-8 pb-24 sm:py-12">
        <div className="nova-container max-w-3xl space-y-6">
          {finalResult.terminatedByAnticheat && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-red-800 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-200">
              <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold">
                  Imtihon Anti-Cheat tizimi tomonidan avtomatik yakunlangan
                </p>
                <p className="mt-0.5 opacity-90">
                  Test paytida qoidabuzarlik qayd etilgan (
                  {finalResult.tabSwitches} marta).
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
                {evalResult.hasWeightedPoints ? (
                  <>
                    <p className="font-display text-3xl font-extrabold text-nova-gold">
                      {formatPoints(evalResult.earnedPoints)} /{" "}
                      {formatPoints(evalResult.maxPoints)}
                    </p>
                    <p className="font-mono text-xs font-bold text-white/85">
                      ball · {evalResult.correctCount}/
                      {evalResult.totalQuestions} to&apos;g&apos;ri (
                      {evalResult.percentage}%)
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-3xl font-extrabold text-nova-gold">
                      {evalResult.correctCount} / {evalResult.totalQuestions}
                    </p>
                    <p className="font-mono text-xs font-bold text-white/85">
                      {evalResult.percentage}% to&apos;g&apos;ri
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Question-by-Question Review */}
          <div className="space-y-4">
            <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
              Savollar tahlili va yechimlar
            </h2>

            {exam.questions.map((q, idx) => {
              const chosen = finalResult.answers[q.id];
              const isWritten = isShortAnswerQuestion(q);
              const answered = isQuestionAnswered(q, chosen);
              const isCorrect = isQuestionCorrect(q, chosen);
              const pts = getQuestionPoints(q);

              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-nova-navy/[0.08] bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-nova-blue dark:text-nova-gold">
                        Savol {idx + 1}
                      </span>
                      {isWritten && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                          <PenLine className="h-3 w-3" />
                          Yozma
                        </span>
                      )}
                      {evalResult.hasWeightedPoints && (
                        <span className="rounded-full bg-[#F5F6FA] px-2 py-0.5 font-mono text-[10px] font-bold text-nova-navy/70 dark:bg-white/10 dark:text-white/75">
                          {isCorrect ? `+${formatPoints(pts)}` : `0`} /{" "}
                          {formatPoints(pts)} ball
                        </span>
                      )}
                    </div>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        To&apos;g&apos;ri
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                        <XCircle className="h-3.5 w-3.5" />
                        {!answered ? "Javob berilmagan" : "Xato"}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 whitespace-pre-line text-sm font-semibold text-nova-navy dark:text-white">
                    {q.prompt}
                  </p>

                  {q.imageUrl && (
                    <div className="mt-3 overflow-hidden rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-2 dark:border-white/10 dark:bg-[#0B1324]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={q.imageUrl}
                        alt={`Savol ${idx + 1} chizmasi`}
                        className="mx-auto max-h-64 rounded-xl object-contain"
                      />
                    </div>
                  )}

                  {isWritten ? (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div
                        className={`rounded-xl border px-3.5 py-2.5 text-xs ${
                          isCorrect
                            ? "border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-200"
                            : "border-red-300 bg-red-50 text-red-800 dark:border-red-500/40 dark:bg-red-950/40 dark:text-red-200"
                        }`}
                      >
                        <span className="block text-[10px] uppercase tracking-wider opacity-75">
                          Sizning javobingiz
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-bold">
                          {answered ? String(chosen) : "—"}
                        </span>
                      </div>
                      <div className="rounded-xl border border-emerald-400 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-200">
                        <span className="block text-[10px] uppercase tracking-wider opacity-75">
                          To&apos;g&apos;ri javob
                        </span>
                        <span className="mt-0.5 block font-mono text-sm font-bold">
                          {displayPrimaryAnswer(q.correctAnswer)}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {(q.options || []).map((opt, optIdx) => {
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
                  )}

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

  // 6. Time Window Gate
  if (!started && user.role !== "admin" && timeStatus.state === "upcoming") {
    return (
      <section className="nova-airy-bg py-14 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl bg-[#0B1324] p-8 text-white shadow-academic-lg">
            <CalendarClock className="mx-auto h-10 w-10 text-nova-gold" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-white">
              {exam.title}
            </h1>
            <p className="mt-2 text-xs text-white/75 sm:text-sm">
              Imtihon hali boshlanmadi. Boshlanish vaqti:{" "}
              <strong className="text-nova-gold">
                {exam.startsAt ? formatLocalDateTime(exam.startsAt) : ""}
              </strong>
            </p>
            {timeStatus.secondsUntilStart !== null && (
              <div className="mt-5 inline-block rounded-2xl border border-nova-gold/40 bg-white/10 px-6 py-3">
                <p className="text-[11px] uppercase tracking-wider text-white/70">
                  Boshlanishiga qoldi
                </p>
                <p className="mt-1 font-mono text-3xl font-extrabold text-nova-gold">
                  {formatCountdownHMS(timeStatus.secondsUntilStart)}
                </p>
              </div>
            )}
            <div className="mt-6">
              <Link
                href="/olympiads"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" />
                Olimpiadalarga qaytish
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!started && user.role !== "admin" && timeStatus.state === "ended") {
    return (
      <section className="nova-airy-bg py-14 pb-24">
        <div className="nova-container max-w-xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/10 dark:bg-[#101B32]">
            <Lock className="mx-auto h-10 w-10 text-red-500" />
            <h1 className="mt-4 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Imtihon vaqti tugagan
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              <strong>{exam.title}</strong> uchun belgilangan vaqt (
              {exam.endsAt ? formatLocalDateTime(exam.endsAt) : ""}) yakunlangan.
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

  // 7. Pre-exam Briefing + Optional PIN Code Gate
  if (!started) {
    return (
      <section className="nova-airy-bg py-10 pb-24 sm:py-14">
        <div className="nova-container max-w-2xl space-y-6">
          <div className="rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
              Qattiq Onlayn Olimpiada Rejimi
            </span>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
              {exam.title}
            </h1>
            <div className="mt-4 flex flex-wrap gap-2.5 text-xs text-white/80">
              <span className="rounded-full bg-white/10 px-3 py-1">
                Fan: {SUBJECT_NAMES[exam.subjectSlug] || exam.subjectSlug}
              </span>
              <span className="rounded-full bg-white/10 px-3 py-1">
                Savollar: {exam.questions.length} ta
                {examMeta.writtenCount > 0 && examMeta.mcqCount > 0
                  ? ` (${examMeta.mcqCount} test + ${examMeta.writtenCount} yozma)`
                  : examMeta.writtenCount > 0
                  ? " (yozma)"
                  : ""}
              </span>
              {examMeta.hasWeightedPoints && (
                <span className="rounded-full bg-nova-gold/20 px-3 py-1 font-bold text-nova-gold">
                  Jami: {formatPoints(examMeta.maxPoints)} ball
                </span>
              )}
              <span className="rounded-full bg-white/10 px-3 py-1">
                Vaqt: {exam.durationMinutes} daqiqa
              </span>
              {exam.endsAt && (
                <span className="rounded-full bg-red-500/20 px-3 py-1 font-semibold text-red-200">
                  Tugash: {formatLocalDateTime(exam.endsAt)}
                </span>
              )}
            </div>
          </div>

          <div className="rounded-3xl border border-amber-300 bg-amber-50 p-6 dark:border-amber-500/35 dark:bg-amber-950/30">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="space-y-2 text-xs text-amber-950 dark:text-amber-100 sm:text-sm">
                <p className="font-display text-base font-extrabold">
                  Maksimal Anti-Cheat va xavfsizlik qoidalari
                </p>
                <ul className="list-disc space-y-1 pl-4">
                  <li>
                    Kompyuterda imtihon <strong>to&apos;liq ekran (Fullscreen)</strong>{" "}
                    rejimida ochiladi; boshqa tab, ilova yoki to&apos;liq ekrandan
                    chiqish taqiqlanadi.
                  </li>
                  <li>
                    Nusxa olish (`Ctrl+C`), joylash (`Ctrl+V`), ekran bosish va
                    sahifani yangilab vaqtni qayta boshlash bloklangan.
                  </li>
                  <li>
                    {exam.maxTabSwitches === 1 ? (
                      <strong>
                        Qoidabuzarlik 1 marta qayd etilsa ham test darhol
                        to&apos;xtatiladi (faqat Admin ruxsati bilan qayta
                        boshlash mumkin).
                      </strong>
                    ) : (
                      <>
                        Qoidabuzarlik qayd etilsa ogohlantirish olasiz;{" "}
                        <strong>
                          {exam.maxTabSwitches}-martasida test to&apos;xtatiladi.
                        </strong>
                      </>
                    )}
                  </li>
                  <li>
                    To&apos;g&apos;ri javoblar va yechimlar imtihon tugagach{" "}
                    <strong>
                      {exam.revealDelayMinutes === 60
                        ? "1 soatdan keyin"
                        : `${exam.revealDelayMinutes} daqiqadan keyin`}
                    </strong>{" "}
                    yoki Admin ochganda ko&apos;rsatiladi.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {exam.accessCode && user.role !== "admin" && (
            <div className="rounded-3xl border border-nova-blue/25 bg-white p-5 shadow-sm dark:border-nova-gold/30 dark:bg-[#101B32]">
              <label className="flex items-center gap-2 text-xs font-bold text-nova-navy dark:text-white">
                <KeyRound className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                Imtihon kirish kodi (PIN)
              </label>
              <input
                type="text"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(null);
                }}
                placeholder="Admin bergan kirish kodini kiriting..."
                className="mt-2 w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-3 font-mono text-sm font-bold uppercase tracking-widest text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              />
              {pinError && (
                <p className="mt-1.5 text-xs font-semibold text-red-600 dark:text-red-400">
                  {pinError}
                </p>
              )}
            </div>
          )}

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
              <Maximize2 className="h-4 w-4" />
              Qoidalarga roziman — Imtihonni boshlash
            </button>
          </div>
        </div>
      </section>
    );
  }

  // 8. Active Exam Room with Student Watermark
  const currentPresented = presentedQuestions[currentIndex];
  const currentQ = currentPresented?.question;
  const answeredCount = exam.questions.filter((q) =>
    isQuestionAnswered(q, answers[q.id])
  ).length;
  const isLowTime = remainingSeconds <= 300;
  const currentIsWritten = currentQ ? isShortAnswerQuestion(currentQ) : false;
  const watermarkText = `${user.fullName} · ${user.grade}-sinf · ${user.email}`;

  return (
    <section
      className="min-h-[82vh] select-none bg-[#F5F6FA] py-4 pb-24 dark:bg-[#0B1324]"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="nova-container max-w-3xl space-y-4">
        {/* Top Exam Bar */}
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
                    `Imtihonni yakunlaysizmi? (${answeredCount}/${exam.questions.length} savolga javob berilgan)`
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

        {/* Warning Banner */}
        {warningMsg && (
          <div className="flex items-start gap-2.5 rounded-2xl border border-red-400 bg-red-50 px-4 py-3 text-xs font-bold text-red-700 dark:border-red-500/50 dark:bg-red-950/60 dark:text-red-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{warningMsg}</span>
          </div>
        )}

        {/* Active Question Card + Anti-Photo Student Watermark */}
        {currentQ && currentPresented && (
          <div className="relative overflow-hidden rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            {/* Subtle anti-photo watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-around overflow-hidden opacity-[0.045] dark:opacity-[0.06]"
            >
              {[0, 1, 2].map((row) => (
                <p
                  key={row}
                  className="-rotate-12 whitespace-nowrap text-center font-mono text-xs font-bold uppercase tracking-widest text-nova-navy dark:text-white"
                >
                  {watermarkText} &nbsp;&nbsp;•&nbsp;&nbsp; {watermarkText}
                </p>
              ))}
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nova-navy/10 pb-3 dark:border-white/10">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-nova-navy font-mono text-xs font-extrabold text-white dark:bg-nova-gold dark:text-nova-navy">
                    {currentIndex + 1}
                  </span>
                  <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                    Jami {presentedQuestions.length} ta savoldan
                  </span>
                  {currentIsWritten && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2.5 py-0.5 text-[11px] font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                      <PenLine className="h-3 w-3" />
                      Yozma javob
                    </span>
                  )}
                  {examMeta.hasWeightedPoints && (
                    <span className="rounded-full bg-[#F5F6FA] px-2.5 py-0.5 font-mono text-[11px] font-bold text-nova-navy/75 dark:bg-white/10 dark:text-white/80">
                      {formatPoints(getQuestionPoints(currentQ))} ball
                    </span>
                  )}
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

              {currentQ.imageUrl && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-2 dark:border-white/10 dark:bg-[#0B1324]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={currentQ.imageUrl}
                    alt="Savol chizmasi"
                    className="mx-auto max-h-72 rounded-xl object-contain"
                  />
                </div>
              )}

              {currentIsWritten ? (
                <div className="mt-6 space-y-2.5">
                  <label className="block text-xs font-bold text-nova-navy/80 dark:text-white/80">
                    Javobingizni yozing:
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      autoComplete="off"
                      spellCheck={false}
                      value={
                        typeof answers[currentQ.id] === "string"
                          ? (answers[currentQ.id] as string)
                          : ""
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        setAnswers((prev) => ({
                          ...prev,
                          [currentQ.id]: val,
                        }));
                      }}
                      placeholder="Masalan: 42 yoki 3.5 yoki 3/4"
                      className="select-text w-full rounded-2xl border-2 border-nova-blue/30 bg-[#F5F6FA] px-4 py-3.5 font-mono text-base font-bold text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-nova-gold/35 dark:bg-[#0B1324] dark:text-white dark:focus:border-nova-gold"
                    />
                    {typeof answers[currentQ.id] === "string" &&
                      (answers[currentQ.id] as string).length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({
                              ...prev,
                              [currentQ.id]: "",
                            }))
                          }
                          className="shrink-0 rounded-xl border border-nova-navy/15 px-3 py-3 text-xs font-bold text-nova-navy/60 hover:text-red-600 dark:border-white/15 dark:text-white/60"
                        >
                          Tozalash
                        </button>
                      )}
                  </div>
                  <p className="text-[11px] text-nova-navy/60 dark:text-white/60">
                    Son, o&apos;nli kasr (3.5 yoki 3,5), oddiy kasr (3/4) yoki
                    qisqa javob kiriting.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-3">
                  {currentPresented.presentedOptions.map((opt, displayIdx) => {
                    const selected = answers[currentQ.id] === opt.originalIndex;
                    return (
                      <button
                        key={opt.originalIndex}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQ.id]: opt.originalIndex,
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
                          {OPTION_LETTERS[displayIdx]}
                        </span>
                        <span className="text-sm font-medium text-nova-navy dark:text-white">
                          {opt.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Question Map Drawer */}
        {showGrid && (
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
            <p className="mb-3 text-xs font-bold text-nova-navy dark:text-white">
              Savollar xaritasi ({answeredCount}/{presentedQuestions.length} javob
              berilgan)
            </p>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {presentedQuestions.map((item, idx) => {
                const q = item.question;
                const isAns = isQuestionAnswered(q, answers[q.id]);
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

        {/* Bottom Navigation Bar */}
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
            {currentIndex + 1} / {presentedQuestions.length}
          </button>

          {currentIndex < presentedQuestions.length - 1 ? (
            <button
              type="button"
              onClick={() =>
                setCurrentIndex((i) =>
                  Math.min(presentedQuestions.length - 1, i + 1)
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
                    `Imtihonni yakunlaysizmi? (${answeredCount}/${presentedQuestions.length} savolga javob berilgan)`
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
