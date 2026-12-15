"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Bot,
  Loader2,
  Sparkles,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FileJson,
  Image as ImageIcon,
  KeyRound,
  Lock,
  PenLine,
  Plus,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  Trash2,
  Trophy,
  UserCheck,
  Upload,
  Users,
  X,
} from "lucide-react";
import {
  useAuth,
  type SatQuestion,
  type SatQuestionType,
} from "@/lib/auth/AuthProvider";
import {
  evaluateAttempt,
  formatPoints,
  getAnswerRevealStatus,
  getQuestionPoints,
  isShortAnswerQuestion,
} from "@/lib/exams/scoring";
import type { SubjectSlug } from "@/types";
import { getSupabaseClient } from "@/lib/supabase/client";

const SAMPLE_JSON = `[
  {
    "type": "mcq",
    "prompt": "Agar 3x + 7 = 22 bo'lsa, 2x - 1 ning qiymatini toping.",
    "options": ["7", "9", "11", "13"],
    "correctIndex": 1,
    "points": 0.9,
    "explanation": "3x = 15 => x = 5. Demak, 2(5) - 1 = 9."
  },
  {
    "type": "short_answer",
    "prompt": "12 va 18 sonlarining EKUK ini yozing.",
    "correctAnswer": "36",
    "points": 2.6,
    "explanation": "EKUK(12, 18) = 36."
  }
]`;

const SUBJECT_LABELS: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

function formatShortTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("uz-UZ", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function AdminSatExamsTab() {
  const {
    profiles,
    olympiads,
    satExams,
    satAttempts,
    createSatExam,
    toggleSatExamReveal,
    updateSatExamWhitelist,
    deleteSatExam,
    deleteSatAttempt,
    uploadMediaImage,
    deleteMediaImage,
  } = useAuth();

  // Exam metadata & strict controls
  const [title, setTitle] = useState("");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [gradeCategory, setGradeCategory] = useState("5–11-sinflar");
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [maxTabSwitches, setMaxTabSwitches] = useState(1);
  const [linkedOlympiadId, setLinkedOlympiadId] = useState("");
  const [startsAtLocal, setStartsAtLocal] = useState("");
  const [endsAtLocal, setEndsAtLocal] = useState("");
  const [accessCode, setAccessCode] = useState("");
  const [revealDelayMinutes, setRevealDelayMinutes] = useState(60);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [requireApprovedMember, setRequireApprovedMember] = useState(true);
  const [requireWhitelist, setRequireWhitelist] = useState(false);

  // Live Room Check-In / Stage-2 Whitelist drawer per active exam
  const [openWhitelistExamId, setOpenWhitelistExamId] = useState<string | null>(
    null
  );
  const [whitelistSearch, setWhitelistSearch] = useState("");
  const [sourceExamId, setSourceExamId] = useState("");
  const [topNCount, setTopNCount] = useState(10);

  // Questions queue
  const [questions, setQuestions] = useState<SatQuestion[]>([]);

  // AI Test Generator state
  const [aiTopic, setAiTopic] = useState("");
  const [aiCount, setAiCount] = useState(5);
  const [aiDifficulty, setAiDifficulty] = useState("O'rta");
  const [aiMode, setAiMode] = useState<"mcq" | "short_answer" | "mixed">("mcq");
  const [aiGenerating, setAiGenerating] = useState(false);

  // Bulk JSON paste
  const [jsonText, setJsonText] = useState("");
  const [showSample, setShowSample] = useState(false);

  // Single question manual add
  const [qType, setQType] = useState<SatQuestionType>("mcq");
  const [qPoints, setQPoints] = useState("1");
  const [qPrompt, setQPrompt] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctIndex, setCorrectIndex] = useState(0);
  const [qCorrectAnswer, setQCorrectAnswer] = useState("");
  const [qExplanation, setQExplanation] = useState("");
  const [qImageUrl, setQImageUrl] = useState("");
  const [uploadingQImg, setUploadingQImg] = useState(false);

  // Feedback
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const examMap = new Map(satExams.map((e) => [e.id, e]));
  const studentProfiles = profiles.filter((p) => p.role !== "admin");

  const getTopNUserIdsFromExam = (srcExamId: string, topN: number): string[] => {
    const srcExam = examMap.get(srcExamId);
    const matching = satAttempts
      .filter((a) => a.examId === srcExamId && !a.terminatedByAnticheat)
      .map((att) => ({
        att,
        evalRes: evaluateAttempt(srcExam, att),
      }))
      .sort((a, b) => {
        if (b.evalRes.earnedPoints !== a.evalRes.earnedPoints) {
          return b.evalRes.earnedPoints - a.evalRes.earnedPoints;
        }
        return a.att.timeSpentSeconds - b.att.timeSpentSeconds;
      });
    return matching.slice(0, Math.max(1, topN)).map((m) => m.att.userId);
  };

  const handleAiGenerateQuestions = async () => {
    setError(null);
    setSuccess(null);
    if (!aiTopic.trim()) {
      setError("AI uchun mavzuni kiriting (masalan: Kvadrat tenglamalar).");
      return;
    }
    const supabase = getSupabaseClient();
    const sessionRes = supabase ? await supabase.auth.getSession() : null;
    const token = sessionRes?.data?.session?.access_token;
    if (!token) {
      setError("AI Test Yaratuvchi uchun tizimga kirgan bo'lishingiz kerak.");
      return;
    }

    setAiGenerating(true);
    try {
      const res = await fetch("/api/ai/generate-questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subjectSlug,
          gradeCategory,
          topic: aiTopic.trim(),
          count: aiCount,
          difficulty: aiDifficulty,
          questionMode: aiMode,
        }),
      });
      const json = await res.json();
      if (!res.ok || !Array.isArray(json.questions)) {
        setError(json.error || "AI savollar yarata olmadi.");
        return;
      }
      setQuestions((prev) => [...prev, ...json.questions]);
      setSuccess(
        `AI ${json.questions.length} ta savol yaratdi! Pastda tekshirib, imtihonni saqlang.`
      );
      setAiTopic("");
    } catch {
      setError("AI bilan bog'lanishda tarmoq xatoligi yuz berdi.");
    } finally {
      setAiGenerating(false);
    }
  };

  const handleImportJson = () => {
    setError(null);
    setSuccess(null);
    if (!jsonText.trim()) return;
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) {
        setError("JSON massiv ([...]) ko'rinishida bo'lishi kerak.");
        return;
      }
      const imported: SatQuestion[] = [];
      for (let i = 0; i < parsed.length; i++) {
        const item = parsed[i];
        if (!item || typeof item.prompt !== "string" || !item.prompt.trim()) {
          setError(`${i + 1}-savolda prompt matni yo'q.`);
          return;
        }

        const rawPts = item.points !== undefined ? Number(item.points) : 1;
        const points = Number.isFinite(rawPts) && rawPts > 0 ? rawPts : 1;

        const isShort =
          item.type === "short_answer" ||
          (!Array.isArray(item.options) && item.correctAnswer !== undefined);

        if (isShort) {
          const ans =
            item.correctAnswer !== undefined && item.correctAnswer !== null
              ? String(item.correctAnswer).trim()
              : "";
          if (!ans) {
            setError(
              `${i + 1}-yozma savolda correctAnswer ko'rsatilishi shart.`
            );
            return;
          }
          const acceptedAnswers = Array.isArray(item.acceptedAnswers)
            ? item.acceptedAnswers
                .map((x: unknown) => String(x).trim())
                .filter(Boolean)
            : undefined;
          imported.push({
            id: `q-${Date.now()}-${i}`,
            type: "short_answer",
            prompt: item.prompt.trim(),
            correctAnswer: ans,
            acceptedAnswers,
            points,
            imageUrl:
              typeof item.imageUrl === "string" && item.imageUrl.trim()
                ? item.imageUrl.trim()
                : undefined,
            explanation:
              typeof item.explanation === "string"
                ? item.explanation.trim()
                : undefined,
          });
        } else {
          if (!Array.isArray(item.options) || item.options.length !== 4) {
            setError(
              `${i + 1}-savol formati noto'g'ri (4 ta options yoki type: "short_answer" bo'lishi shart).`
            );
            return;
          }
          const ci = Number(item.correctIndex);
          if (Number.isNaN(ci) || ci < 0 || ci > 3) {
            setError(
              `${i + 1}-savolda correctIndex 0 dan 3 gacha bo'lishi kerak.`
            );
            return;
          }
          imported.push({
            id: `q-${Date.now()}-${i}`,
            type: "mcq",
            prompt: item.prompt.trim(),
            options: [
              String(item.options[0]),
              String(item.options[1]),
              String(item.options[2]),
              String(item.options[3]),
            ],
            correctIndex: ci,
            points,
            imageUrl:
              typeof item.imageUrl === "string" && item.imageUrl.trim()
                ? item.imageUrl.trim()
                : undefined,
            explanation:
              typeof item.explanation === "string"
                ? item.explanation.trim()
                : undefined,
          });
        }
      }
      setQuestions((prev) => [...prev, ...imported]);
      setJsonText("");
      const writtenCount = imported.filter((q) =>
        isShortAnswerQuestion(q)
      ).length;
      setSuccess(
        `${imported.length} ta savol yuklandi${
          writtenCount > 0 ? ` (${writtenCount} tasi yozma)` : ""
        }!`
      );
    } catch {
      setError("JSON matnida sintaksis xatosi bor. Qayta tekshiring.");
    }
  };

  const handleAddSingleQuestion = () => {
    setError(null);
    const parsedPts = Number(qPoints);
    const points = Number.isFinite(parsedPts) && parsedPts > 0 ? parsedPts : 1;

    if (!qPrompt.trim()) {
      setError("Savol matnini kiriting.");
      return;
    }

    if (qType === "short_answer") {
      if (!qCorrectAnswer.trim()) {
        setError("Yozma savol uchun to'g'ri javobni kiriting.");
        return;
      }
      const nextQ: SatQuestion = {
        id: `q-${Date.now()}-${questions.length}`,
        type: "short_answer",
        prompt: qPrompt.trim(),
        correctAnswer: qCorrectAnswer.trim(),
        points,
        imageUrl: qImageUrl.trim() || undefined,
        explanation: qExplanation.trim() || undefined,
      };
      setQuestions((prev) => [...prev, nextQ]);
      setQPrompt("");
      setQCorrectAnswer("");
      setQExplanation("");
      setQImageUrl("");
      return;
    }

    if (!optA.trim() || !optB.trim() || !optC.trim() || !optD.trim()) {
      setError("Barcha 4 ta (A, B, C, D) javobni to'ldiring.");
      return;
    }
    const nextQ: SatQuestion = {
      id: `q-${Date.now()}-${questions.length}`,
      type: "mcq",
      prompt: qPrompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
      points,
      imageUrl: qImageUrl.trim() || undefined,
      explanation: qExplanation.trim() || undefined,
    };
    setQuestions((prev) => [...prev, nextQ]);
    setQPrompt("");
    setOptA("");
    setOptB("");
    setOptC("");
    setOptD("");
    setCorrectIndex(0);
    setQExplanation("");
    setQImageUrl("");
  };

  const handleCreateExam = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!title.trim()) {
      setError("Test nomini kiriting.");
      return;
    }
    if (questions.length === 0) {
      setError("Kamida 1 ta savol qo'shing (JSON yoki qo'lda).");
      return;
    }

    const startsIso = startsAtLocal
      ? new Date(startsAtLocal).toISOString()
      : null;
    const endsIso = endsAtLocal ? new Date(endsAtLocal).toISOString() : null;
    if (startsIso && endsIso && Date.parse(endsIso) <= Date.parse(startsIso)) {
      setError("Tugash vaqti boshlanish vaqtidan keyin bo'lishi kerak.");
      return;
    }

    setSaving(true);
    const res = await createSatExam({
      title,
      subjectSlug,
      gradeCategory,
      durationMinutes,
      maxTabSwitches,
      linkedOlympiadId: linkedOlympiadId || null,
      startsAt: startsIso,
      endsAt: endsIso,
      accessCode: accessCode.trim() || null,
      revealAnswers: false,
      revealDelayMinutes: Math.max(0, revealDelayMinutes),
      shuffleQuestions,
      requireApprovedMember,
      requireWhitelist,
      allowedUserIds: [],
      questions,
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.error || "Testni saqlashda xatolik yuz berdi.");
      return;
    }

    setTitle("");
    setLinkedOlympiadId("");
    setStartsAtLocal("");
    setEndsAtLocal("");
    setAccessCode("");
    setRequireWhitelist(false);
    setQuestions([]);
    setSuccess(
      "Yangi maksimal himoyali test yaratildi! Pastdagi 'Yo'qlama / Finalchilar' tugmasi orqali ishtirokchilarni tasdiqlashingiz mumkin."
    );
  };

  const totalQueuedPoints = questions.reduce(
    (sum, q) => sum + getQuestionPoints(q),
    0
  );

  const rankedAttempts = satAttempts
    .map((att) => ({
      att,
      evalRes: evaluateAttempt(examMap.get(att.examId), att),
    }))
    .sort((a, b) => {
      if (b.evalRes.earnedPoints !== a.evalRes.earnedPoints) {
        return b.evalRes.earnedPoints - a.evalRes.earnedPoints;
      }
      return a.att.timeSpentSeconds - b.att.timeSpentSeconds;
    });

  const anticheatBlocked = rankedAttempts.filter(
    ({ att }) => att.terminatedByAnticheat
  );

  return (
    <div className="space-y-6">
      {/* Priority Banner: Anti-Cheat Blocked Students waiting for Admin re-allow */}
      {anticheatBlocked.length > 0 && (
        <div className="rounded-3xl border border-red-300 bg-red-50/80 p-5 shadow-academic dark:border-red-500/40 dark:bg-red-950/35">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />
            <h3 className="font-display text-base font-extrabold text-red-900 dark:text-red-100">
              Anti-Cheat bilan to&apos;xtatilganlar ({anticheatBlocked.length})
            </h3>
          </div>
          <p className="mt-1 text-xs text-red-800/85 dark:text-red-200/80">
            Agar o&apos;quvchi boshqa oynaga bilmasdan o&apos;tib ketgan bo&apos;lsa,
            &quot;Qayta ruxsat berish&quot; tugmasini bosing — u sahifani yangilab
            qaytadan ishlay oladi.
          </p>
          <div className="mt-3 space-y-2">
            {anticheatBlocked.map(({ att }) => (
              <div
                key={att.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-red-200 bg-white p-3.5 dark:border-red-500/30 dark:bg-[#101B32]"
              >
                <div>
                  <p className="text-sm font-bold text-nova-navy dark:text-white">
                    {att.studentName}{" "}
                    <span className="font-normal text-nova-navy/60 dark:text-white/60">
                      ({att.studentGrade}-sinf)
                    </span>
                  </p>
                  <p className="text-[11px] text-red-600 dark:text-red-300">
                    {examMap.get(att.examId)?.title || "Test"} ·{" "}
                    {att.tabSwitches} marta qoidabuzarlik · {att.submittedAt}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteSatAttempt(att.id)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Qayta ruxsat berish
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create Online Exam Card */}
      <form
        onSubmit={handleCreateExam}
        className="space-y-5 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
      >
        <div>
          <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
            Yangi Onlayn Test yaratish (Maksimal Himoya)
          </h2>
          <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
            Xona yo&apos;qlamasi, 2-bosqich Top N qulfi, Fullscreen Anti-Cheat,
            vaqt oynasi va 1 soatdan keyin yechim ochilishi bilan.
          </p>
        </div>

        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-200">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-1">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Test nomi
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Yanvar Matematika 1-bosqich"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Fan
            </label>
            <select
              value={subjectSlug}
              onChange={(e) => setSubjectSlug(e.target.value as SubjectSlug)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="mathematics">Matematika</option>
              <option value="physics">Fizika</option>
              <option value="english">Ingliz tili</option>
              <option value="programming">Dasturlash</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Sinflar
            </label>
            <input
              type="text"
              value={gradeCategory}
              onChange={(e) => setGradeCategory(e.target.value)}
              placeholder="6-sinf"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Davomiyligi (daqiqa)
            </label>
            <input
              type="number"
              min={5}
              max={240}
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Boshlanish vaqti (ixtiyoriy)
            </label>
            <input
              type="datetime-local"
              value={startsAtLocal}
              onChange={(e) => setStartsAtLocal(e.target.value)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Tugash vaqti (ixtiyoriy)
            </label>
            <input
              type="datetime-local"
              value={endsAtLocal}
              onChange={(e) => setEndsAtLocal(e.target.value)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Kirish kodi — PIN (ixtiyoriy)
            </label>
            <input
              type="text"
              value={accessCode}
              onChange={(e) => setAccessCode(e.target.value)}
              placeholder="Masalan: NOVA26"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 font-mono text-sm uppercase text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Yechimlarni ochish kechikishi (daq)
            </label>
            <input
              type="number"
              min={0}
              max={1440}
              value={revealDelayMinutes}
              onChange={(e) => setRevealDelayMinutes(Number(e.target.value))}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
            <p className="mt-0.5 text-[10px] text-nova-navy/55 dark:text-white/55">
              60 = imtihon tugagach 1 soatdan keyin ochiladi
            </p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Anti-Cheat rejimi
            </label>
            <select
              value={maxTabSwitches}
              onChange={(e) => setMaxTabSwitches(Number(e.target.value))}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value={1}>Qattiq — 1 marta chiqsa to&apos;xtaydi</option>
              <option value={2}>Ogohlantirish — 2-martada to&apos;xtaydi</option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Olimpiadaga bog&apos;lash (Ro&apos;yxatdan o&apos;tganlar qulfi)
            </label>
            <select
              value={linkedOlympiadId}
              onChange={(e) => setLinkedOlympiadId(e.target.value)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="">
                Olimpiadaga bog&apos;lanmagan (boshqa qulflar amal qiladi)
              </option>
              {olympiads.map((o) => (
                <option key={o.id} value={o.id}>
                  Faqat &quot;{o.title}&quot; olimpiadasiga ro&apos;yxatdan o&apos;tganlar
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2.5 sm:col-span-2 lg:col-span-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-nova-navy dark:text-white">
              <input
                type="checkbox"
                checked={requireWhitelist}
                onChange={(e) => setRequireWhitelist(e.target.checked)}
                className="h-4 w-4 rounded accent-nova-blue"
              />
              <span>
                <strong>Xona yo&apos;qlamasi / Finalchilar qulfi (Whitelist)</strong> — faqat Admin ✅ bosgan yoki 1-bosqichdan Top N ga kirganlar kira oladi (tashqaridan kirishni 100% yopadi)
              </span>
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-nova-navy dark:text-white">
              <input
                type="checkbox"
                checked={shuffleQuestions}
                onChange={(e) => setShuffleQuestions(e.target.checked)}
                className="h-4 w-4 rounded accent-nova-blue"
              />
              Savol va variantlarni aralashtirish (Shuffle)
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-nova-navy dark:text-white">
              <input
                type="checkbox"
                checked={requireApprovedMember}
                onChange={(e) => setRequireApprovedMember(e.target.checked)}
                className="h-4 w-4 rounded accent-nova-blue"
              />
              Faqat tasdiqlangan NOVA a&apos;zolari (soxta 2-akkauntdan himoya)
            </label>
          </div>
        </div>

        {/* AI Test Generator (Admin / Staff) */}
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.05] p-4 dark:border-emerald-400/25 dark:bg-emerald-500/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
              <Bot className="h-4 w-4" />
              NOVA AI Test Yaratuvchi (mavzu bo&apos;yicha avtomatik savollar)
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
              Gemini AI
            </span>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <input
              type="text"
              value={aiTopic}
              onChange={(e) => setAiTopic(e.target.value)}
              placeholder="Mavzu: masalan, Kvadrat tenglamalar"
              className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none focus:border-emerald-500 dark:border-white/15 dark:bg-[#0B1324] dark:text-white sm:col-span-2"
            />
            <select
              value={aiCount}
              onChange={(e) => setAiCount(Number(e.target.value))}
              className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs font-semibold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value={3}>3 ta savol</option>
              <option value={5}>5 ta savol</option>
              <option value={10}>10 ta savol</option>
            </select>
            <select
              value={aiDifficulty}
              onChange={(e) => setAiDifficulty(e.target.value)}
              className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs font-semibold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="Oson">Oson (Maktab)</option>
              <option value="O'rta">O&apos;rta (Chuqurlashtirilgan)</option>
              <option value="Olimpiada">Qiyin (Olimpiada / SAT)</option>
            </select>
          </div>

          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-nova-navy/70 dark:text-white/70">
                Tur:
              </span>
              <select
                value={aiMode}
                onChange={(e) =>
                  setAiMode(e.target.value as "mcq" | "short_answer" | "mixed")
                }
                className="rounded-lg border border-nova-navy/15 bg-white px-2.5 py-1 text-xs font-bold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              >
                <option value="mcq">Test (A/B/C/D)</option>
                <option value="short_answer">Yozma (ochiq javob)</option>
                <option value="mixed">Aralash (Test + Yozma)</option>
              </select>
            </div>

            <button
              type="button"
              disabled={aiGenerating}
              onClick={handleAiGenerateQuestions}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 disabled:opacity-50"
            >
              {aiGenerating ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              {aiGenerating
                ? "Savollar yaratilmoqda..."
                : "AI bilan savollar yaratish"}
            </button>
          </div>
        </div>

        {/* Fast JSON Import */}
        <div className="rounded-2xl border border-nova-blue/20 bg-nova-blue/[0.04] p-4 dark:border-nova-gold/25 dark:bg-nova-gold/[0.06]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nova-navy dark:text-nova-gold">
              <FileJson className="h-4 w-4" />
              Tezkor JSON yuklash (test + yozma savollar + ballar)
            </span>
            <button
              type="button"
              onClick={() => setShowSample((s) => !s)}
              className="text-[11px] font-bold text-nova-blue underline dark:text-nova-gold"
            >
              {showSample ? "Namunani yashirish" : "Namuna formatni ko'rish"}
            </button>
          </div>

          {showSample && (
            <pre className="mt-2 overflow-x-auto rounded-xl bg-[#0B1324] p-3 font-mono text-[11px] text-emerald-300">
              {SAMPLE_JSON}
            </pre>
          )}

          <textarea
            rows={4}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            placeholder='[{"prompt":"...","options":["A","B","C","D"],"correctIndex":0,"points":0.9}, {"type":"short_answer","prompt":"...","correctAnswer":"42","points":2.6}]'
            className="mt-2.5 w-full rounded-xl border border-nova-navy/15 bg-white p-3 font-mono text-xs text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
          />

          <button
            type="button"
            onClick={handleImportJson}
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-nova-navy px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-blue dark:bg-nova-gold dark:text-nova-navy"
          >
            <Plus className="h-3.5 w-3.5" />
            JSON&apos;dan savollarni qo&apos;shish
          </button>
        </div>

        {/* Manual Single Question Add */}
        <div className="space-y-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold text-nova-navy dark:text-white">
              Yoki qo&apos;lda bitta savol qo&apos;shish
            </p>
            <div className="flex items-center gap-2">
              <select
                value={qType}
                onChange={(e) => setQType(e.target.value as SatQuestionType)}
                className="rounded-lg border border-nova-navy/15 bg-white px-2.5 py-1 text-xs font-bold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              >
                <option value="mcq">Test (A/B/C/D)</option>
                <option value="short_answer">Yozma (ochiq javob)</option>
              </select>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={qPoints}
                onChange={(e) => setQPoints(e.target.value)}
                placeholder="Ball"
                title="Savol bali"
                className="w-20 rounded-lg border border-nova-navy/15 bg-white px-2.5 py-1 font-mono text-xs font-bold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              />
              <span className="text-[11px] font-semibold text-nova-navy/60 dark:text-white/60">
                ball
              </span>
            </div>
          </div>

          <textarea
            rows={2}
            value={qPrompt}
            onChange={(e) => setQPrompt(e.target.value)}
            placeholder="Savol matnini yozing..."
            className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
          />

          {qType === "short_answer" ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={qCorrectAnswer}
                onChange={(e) => setQCorrectAnswer(e.target.value)}
                placeholder="To'g'ri javob (masalan: 42 yoki 3.5|7/2)"
                className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 font-mono text-xs font-bold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              />
              <input
                type="text"
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                placeholder="Qisqa izoh (ixtiyoriy)"
                className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
              />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={optA}
                  onChange={(e) => setOptA(e.target.value)}
                  placeholder="A varianti"
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                />
                <input
                  type="text"
                  value={optB}
                  onChange={(e) => setOptB(e.target.value)}
                  placeholder="B varianti"
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                />
                <input
                  type="text"
                  value={optC}
                  onChange={(e) => setOptC(e.target.value)}
                  placeholder="C varianti"
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                />
                <input
                  type="text"
                  value={optD}
                  onChange={(e) => setOptD(e.target.value)}
                  placeholder="D varianti"
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                />
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <select
                  value={correctIndex}
                  onChange={(e) => setCorrectIndex(Number(e.target.value))}
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs font-bold text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value={0}>To&apos;g&apos;ri javob: A</option>
                  <option value={1}>To&apos;g&apos;ri javob: B</option>
                  <option value={2}>To&apos;g&apos;ri javob: C</option>
                  <option value={3}>To&apos;g&apos;ri javob: D</option>
                </select>
                <input
                  type="text"
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  placeholder="Qisqa izoh (ixtiyoriy)"
                  className="rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                />
              </div>
            </>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-nova-navy/15 bg-white px-3.5 py-1.5 text-xs font-bold text-nova-navy hover:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white">
              <Upload className="h-3.5 w-3.5" />
              {uploadingQImg ? "Yuklanmoqda..." : "Chizma / Rasm qo'shish (ixtiyoriy)"}
              <input
                type="file"
                accept="image/*"
                disabled={uploadingQImg}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setError(null);
                  setUploadingQImg(true);
                  const res = await uploadMediaImage(file, "exams");
                  setUploadingQImg(false);
                  if (!res.ok || !res.url) {
                    setError(res.error || "Rasmni yuklashda xatolik.");
                    return;
                  }
                  setQImageUrl(res.url);
                }}
                className="hidden"
              />
            </label>
            {qImageUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                <ImageIcon className="h-3.5 w-3.5" />
                Rasm biriktirildi
                <button
                  type="button"
                  onClick={() => {
                    const prev = qImageUrl;
                    setQImageUrl("");
                    void deleteMediaImage(prev);
                  }}
                  className="text-red-500 hover:text-red-700"
                  title="Rasmni olib tashlash"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddSingleQuestion}
            className="inline-flex items-center gap-1.5 rounded-full border border-nova-blue/30 bg-white px-4 py-1.5 text-xs font-bold text-nova-blue hover:bg-nova-blue/5 dark:border-nova-gold/40 dark:bg-transparent dark:text-nova-gold"
          >
            <Plus className="h-3.5 w-3.5" />
            Savolni qo&apos;shish
          </button>
        </div>

        {/* Queued Questions Preview */}
        {questions.length > 0 && (
          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-nova-navy dark:text-white">
                Qo&apos;shilgan savollar ({questions.length} ta · Jami{" "}
                {formatPoints(totalQueuedPoints)} ball):
              </p>
              <button
                type="button"
                onClick={() => setQuestions([])}
                className="text-[11px] font-bold text-red-500 hover:underline"
              >
                Hammasini tozalash
              </button>
            </div>
            <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {questions.map((q, idx) => {
                const isWritten = isShortAnswerQuestion(q);
                const pts = getQuestionPoints(q);
                return (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-nova-navy/10 bg-[#F5F6FA] px-3.5 py-2.5 text-xs dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="min-w-0">
                      <span className="font-semibold text-nova-navy dark:text-white">
                        {idx + 1}. {q.prompt}
                      </span>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px]">
                        {isWritten ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2 py-0.5 font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                            <PenLine className="h-3 w-3" />
                            Yozma: {q.correctAnswer}
                          </span>
                        ) : (
                          <span className="text-emerald-700 dark:text-emerald-300">
                            To&apos;g&apos;ri:{" "}
                            {["A", "B", "C", "D"][q.correctIndex ?? 0]} —{" "}
                            {q.options?.[q.correctIndex ?? 0]}
                          </span>
                        )}
                        <span className="rounded-full bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-nova-navy/70 dark:bg-white/10 dark:text-white/75">
                          {formatPoints(pts)} ball
                        </span>
                        {q.imageUrl && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                            <ImageIcon className="h-3 w-3" />
                            Rasm
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setQuestions((prev) =>
                          prev.filter((item) => item.id !== q.id)
                        )
                      }
                      className="shrink-0 text-red-500 hover:text-red-700"
                      aria-label="O'chirish"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={saving || questions.length === 0}
          className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white shadow-academic transition hover:bg-nova-navy disabled:opacity-50 dark:bg-nova-gold dark:text-nova-navy"
        >
          <CheckCircle2 className="h-4 w-4" />
          {saving
            ? "Saqlanmoqda..."
            : `Testni saytga chiqarish (${questions.length} savol)`}
        </button>
      </form>

      {/* Active Online Exams List + Live Room Check-In & Stage-2 Whitelist Drawer */}
      <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
        <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
          Faol onlayn testlar ({satExams.length})
        </h3>
        {satExams.length === 0 ? (
          <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
            Hozircha onlayn testlar yaratilmagan.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {satExams.map((exam) => {
              const writtenCnt = exam.questions.filter((q) =>
                isShortAnswerQuestion(q)
              ).length;
              const rev = getAnswerRevealStatus(exam, Date.now());
              const isDrawerOpen = openWhitelistExamId === exam.id;
              const allowedSet = new Set(exam.allowedUserIds);
              const filteredStudents = studentProfiles.filter((st) => {
                if (!whitelistSearch.trim()) return true;
                const q = whitelistSearch.trim().toLowerCase();
                return (
                  st.fullName.toLowerCase().includes(q) ||
                  st.grade.toLowerCase().includes(q) ||
                  st.email.toLowerCase().includes(q)
                );
              });
              const otherExams = satExams.filter((o) => o.id !== exam.id);

              return (
                <div
                  key={exam.id}
                  className="space-y-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
                        {exam.title}
                      </p>
                      <p className="flex flex-wrap items-center gap-2 text-xs text-nova-navy/65 dark:text-white/65">
                        <span>{SUBJECT_LABELS[exam.subjectSlug]}</span>
                        <span>·</span>
                        <span>
                          {exam.questions.length} savol
                          {writtenCnt > 0 ? ` (${writtenCnt} yozma)` : ""}
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {exam.durationMinutes} daq
                        </span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3 w-3" />
                          Anti-Cheat ({exam.maxTabSwitches}x)
                        </span>
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
                        {exam.requireWhitelist && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                            <ClipboardCheck className="h-3 w-3" />
                            Yo&apos;qlama qulfi: {exam.allowedUserIds.length} kishi
                          </span>
                        )}
                        {exam.startsAt && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-nova-navy/75 dark:bg-white/10 dark:text-white/75">
                            <CalendarClock className="h-3 w-3" />
                            {formatShortTime(exam.startsAt)}
                            {exam.endsAt ? ` — ${formatShortTime(exam.endsAt)}` : ""}
                          </span>
                        )}
                        {exam.accessCode && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2 py-0.5 font-mono text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                            <KeyRound className="h-3 w-3" />
                            PIN: {exam.accessCode}
                          </span>
                        )}
                        {exam.shuffleQuestions && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-0.5 text-nova-navy/70 dark:bg-white/10 dark:text-white/70">
                            <Shuffle className="h-3 w-3" />
                            Shuffle
                          </span>
                        )}
                        {exam.requireApprovedMember && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-950/50 dark:text-nova-gold">
                            <UserCheck className="h-3 w-3" />
                            Tasdiqlangan a&apos;zolar
                          </span>
                        )}
                        {exam.linkedOlympiadId && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-amber-800 dark:bg-amber-950/50 dark:text-nova-gold">
                            <Lock className="h-3 w-3" />
                            Ro&apos;yxatdan o&apos;tganlar
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenWhitelistExamId(isDrawerOpen ? null : exam.id);
                          setWhitelistSearch("");
                          setSourceExamId(otherExams[0]?.id || "");
                        }}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          exam.requireWhitelist
                            ? "bg-emerald-600 text-white hover:bg-emerald-700"
                            : "border border-nova-navy/15 bg-white text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                        }`}
                      >
                        <Users className="h-3.5 w-3.5" />
                        Yo&apos;qlama / Finalchilar ({exam.allowedUserIds.length})
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          void toggleSatExamReveal(exam.id, !exam.revealAnswers)
                        }
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          rev.revealed
                            ? "border border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/40 dark:text-emerald-300"
                            : "border border-nova-navy/15 bg-white text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                        }`}
                      >
                        {rev.revealed ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            Yechimlar ochiq
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            Yechimlarni ochish
                          </>
                        )}
                      </button>

                      <Link
                        href={`/exams/${exam.id}`}
                        className="inline-flex items-center gap-1 rounded-full bg-nova-blue px-3.5 py-1.5 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                      >
                        Ochish
                        <ExternalLink className="h-3 w-3" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => void deleteSatExam(exam.id)}
                        className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-bold text-red-600 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        O&apos;chirish
                      </button>
                    </div>
                  </div>

                  {/* Live Room Check-In & Stage-2 Top N Whitelist Drawer */}
                  {isDrawerOpen && (
                    <div className="space-y-3 rounded-2xl border border-nova-blue/25 bg-white p-4 dark:border-nova-gold/30 dark:bg-[#0B1324]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-nova-navy/10 pb-3 dark:border-white/10">
                        <div>
                          <p className="text-xs font-extrabold text-nova-navy dark:text-white">
                            Xona yo&apos;qlamasi va 2-bosqich Finalchilar qulfi
                          </p>
                          <p className="text-[11px] text-nova-navy/60 dark:text-white/60">
                            Qulf yoqilganda faqat ✅ belgilangan o&apos;quvchilar
                            kira oladi (tashqaridagilar kira olmaydi).
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            void updateSatExamWhitelist(
                              exam.id,
                              !exam.requireWhitelist,
                              exam.allowedUserIds
                            )
                          }
                          className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                            exam.requireWhitelist
                              ? "bg-emerald-600 text-white"
                              : "bg-nova-navy/10 text-nova-navy dark:bg-white/10 dark:text-white"
                          }`}
                        >
                          {exam.requireWhitelist
                            ? "Qulf YOQIQ (O'chirish)"
                            : "Qulf O'CHIQ (Yoqish)"}
                        </button>
                      </div>

                      {/* Auto-Select Top N from Stage 1 */}
                      {otherExams.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 rounded-xl bg-[#F5F6FA] p-3 dark:bg-white/[0.04]">
                          <span className="text-[11px] font-bold text-nova-navy dark:text-nova-gold">
                            1-bosqichdan avtomatik saralash:
                          </span>
                          <select
                            value={sourceExamId}
                            onChange={(e) => setSourceExamId(e.target.value)}
                            className="rounded-lg border border-nova-navy/15 bg-white px-2.5 py-1 text-xs text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
                          >
                            {otherExams.map((o) => (
                              <option key={o.id} value={o.id}>
                                {o.title}
                              </option>
                            ))}
                          </select>
                          <span className="text-xs font-semibold text-nova-navy/70 dark:text-white/70">
                            Top
                          </span>
                          <input
                            type="number"
                            min={1}
                            max={200}
                            value={topNCount}
                            onChange={(e) =>
                              setTopNCount(Number(e.target.value))
                            }
                            className="w-16 rounded-lg border border-nova-navy/15 bg-white px-2 py-1 font-mono text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              if (!sourceExamId) return;
                              const topIds = getTopNUserIdsFromExam(
                                sourceExamId,
                                topNCount
                              );
                              void updateSatExamWhitelist(
                                exam.id,
                                true,
                                topIds
                              );
                            }}
                            className="rounded-full bg-nova-blue px-3 py-1 text-[11px] font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                          >
                            Top {topNCount} ni tanlash
                          </button>
                        </div>
                      )}

                      {/* Live Student Check-In Search & 1-Tap Toggles */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="relative flex-1 min-w-[180px]">
                          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-nova-navy/45 dark:text-white/45" />
                          <input
                            type="text"
                            value={whitelistSearch}
                            onChange={(e) => setWhitelistSearch(e.target.value)}
                            placeholder="O'quvchi ismi yoki sinfini qidiring..."
                            className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] py-1.5 pl-8 pr-3 text-xs text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                          />
                        </div>
                        {exam.allowedUserIds.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              void updateSatExamWhitelist(
                                exam.id,
                                exam.requireWhitelist,
                                []
                              )
                            }
                            className="text-[11px] font-bold text-red-500 hover:underline"
                          >
                            Ro&apos;yxatni tozalash
                          </button>
                        )}
                      </div>

                      <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                        {filteredStudents.length === 0 ? (
                          <p className="py-2 text-center text-xs text-nova-navy/55 dark:text-white/55">
                            O&apos;quvchilar topilmadi.
                          </p>
                        ) : (
                          filteredStudents.map((st) => {
                            const checked = allowedSet.has(st.id);
                            return (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => {
                                  const nextIds = checked
                                    ? exam.allowedUserIds.filter(
                                        (uid) => uid !== st.id
                                      )
                                    : [...exam.allowedUserIds, st.id];
                                  void updateSatExamWhitelist(
                                    exam.id,
                                    true,
                                    nextIds
                                  );
                                }}
                                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition ${
                                  checked
                                    ? "border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-500/50 dark:bg-emerald-950/40 dark:text-emerald-100"
                                    : "border-nova-navy/10 bg-[#F5F6FA] text-nova-navy/80 hover:border-nova-blue/40 dark:border-white/10 dark:bg-white/[0.03] dark:text-white/80"
                                }`}
                              >
                                <span className="truncate font-semibold">
                                  {st.fullName}{" "}
                                  <span className="font-normal opacity-65">
                                    ({st.grade}-sinf)
                                  </span>
                                </span>
                                <span className="shrink-0 font-mono text-[11px] font-bold">
                                  {checked ? "✅ Xonada / Ruxsat bor" : "+ Ruxsat berish"}
                                </span>
                              </button>
                            );
                          })
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Leaderboard & Anti-Cheat Log */}
      <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-nova-gold" />
          <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
            Natijalar va Anti-Cheat reytingi ({rankedAttempts.length})
          </h3>
        </div>

        {rankedAttempts.length === 0 ? (
          <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
            Hali birorta o&apos;quvchi test topshirmagan.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {rankedAttempts.map(({ att, evalRes }, idx) => {
              const suspiciousSpeed =
                evalRes.totalQuestions >= 5 &&
                att.timeSpentSeconds / evalRes.totalQuestions < 5 &&
                evalRes.percentage >= 70;
              return (
                <div
                  key={att.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-nova-blue dark:text-nova-gold">
                        #{idx + 1}
                      </span>
                      <span className="text-sm font-bold text-nova-navy dark:text-white">
                        {att.studentName}
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-nova-navy/70 dark:bg-white/10 dark:text-white/70">
                        {att.studentGrade}-sinf
                      </span>
                      {att.terminatedByAnticheat && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950/60 dark:text-red-300">
                          <ShieldAlert className="h-3 w-3" />
                          Anti-Cheat ({att.tabSwitches}x)
                        </span>
                      )}
                      {suspiciousSpeed && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                          <AlertTriangle className="h-3 w-3" />
                          Juda tez yechilgan (tekshiring)
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-nova-navy/60 dark:text-white/60">
                      {examMap.get(att.examId)?.title || "Test"} ·{" "}
                      {Math.floor(att.timeSpentSeconds / 60)} daq{" "}
                      {att.timeSpentSeconds % 60} son · {att.submittedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      {evalRes.hasWeightedPoints ? (
                        <>
                          <p className="font-mono text-sm font-extrabold text-nova-navy dark:text-nova-gold">
                            {formatPoints(evalRes.earnedPoints)}/
                            {formatPoints(evalRes.maxPoints)} ball
                          </p>
                          <p className="text-[11px] font-semibold text-nova-navy/60 dark:text-white/60">
                            {evalRes.correctCount}/{evalRes.totalQuestions} ·{" "}
                            {evalRes.percentage}%
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="font-mono text-sm font-extrabold text-nova-navy dark:text-nova-gold">
                            {evalRes.correctCount}/{evalRes.totalQuestions}
                          </p>
                          <p className="text-[11px] font-semibold text-nova-navy/60 dark:text-white/60">
                            {evalRes.percentage}%
                          </p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      title="Qayta topshirishga ruxsat berish (natijani o'chirish)"
                      onClick={() => void deleteSatAttempt(att.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-nova-navy/15 bg-white px-3 py-1.5 text-[11px] font-bold text-nova-navy/75 hover:border-red-300 hover:text-red-600 dark:border-white/15 dark:bg-white/10 dark:text-white/75"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Qayta ruxsat
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
