"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileJson,
  Lock,
  Plus,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Trophy,
} from "lucide-react";
import {
  useAuth,
  type SatQuestion,
} from "@/lib/auth/AuthProvider";
import type { SubjectSlug } from "@/types";

const SAMPLE_JSON = `[
  {
    "prompt": "Agar 3x + 7 = 22 bo'lsa, 2x - 1 ning qiymatini toping.",
    "options": ["7", "9", "11", "13"],
    "correctIndex": 1,
    "explanation": "3x = 15 => x = 5. Demak, 2(5) - 1 = 9."
  }
]`;

const SUBJECT_LABELS: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function AdminSatExamsTab() {
  const {
    olympiads,
    satExams,
    satAttempts,
    createSatExam,
    deleteSatExam,
    deleteSatAttempt,
  } = useAuth();

  // Exam metadata
  const [title, setTitle] = useState("");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [gradeCategory, setGradeCategory] = useState("5–11-sinflar");
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [maxTabSwitches, setMaxTabSwitches] = useState(1);
  const [linkedOlympiadId, setLinkedOlympiadId] = useState("");

  // Questions queue
  const [questions, setQuestions] = useState<SatQuestion[]>([]);

  // Bulk JSON paste
  const [jsonText, setJsonText] = useState("");
  const [showSample, setShowSample] = useState(false);

  // Single question manual add
  const [qPrompt, setQPrompt] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correctIndex, setCorrectIndex] = useState(0);
  const [qExplanation, setQExplanation] = useState("");

  // Feedback
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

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
        if (
          !item ||
          typeof item.prompt !== "string" ||
          !Array.isArray(item.options) ||
          item.options.length !== 4
        ) {
          setError(
            `${i + 1}-savol formati noto'g'ri (prompt va 4 ta options bo'lishi shart).`
          );
          return;
        }
        const ci = Number(item.correctIndex);
        if (Number.isNaN(ci) || ci < 0 || ci > 3) {
          setError(`${i + 1}-savolda correctIndex 0 dan 3 gacha bo'lishi kerak.`);
          return;
        }
        imported.push({
          id: `q-${Date.now()}-${i}`,
          prompt: item.prompt.trim(),
          options: [
            String(item.options[0]),
            String(item.options[1]),
            String(item.options[2]),
            String(item.options[3]),
          ],
          correctIndex: ci,
          explanation:
            typeof item.explanation === "string" ? item.explanation.trim() : undefined,
        });
      }
      setQuestions((prev) => [...prev, ...imported]);
      setJsonText("");
      setSuccess(`${imported.length} ta savol ro'yxatga muvaffaqiyatli yuklandi!`);
    } catch {
      setError("JSON matnida sintaksis xatosi bor. Qayta tekshiring.");
    }
  };

  const handleAddSingleQuestion = () => {
    setError(null);
    if (
      !qPrompt.trim() ||
      !optA.trim() ||
      !optB.trim() ||
      !optC.trim() ||
      !optD.trim()
    ) {
      setError("Savol matni va barcha 4 ta (A, B, C, D) javobni to'ldiring.");
      return;
    }
    const nextQ: SatQuestion = {
      id: `q-${Date.now()}-${questions.length}`,
      prompt: qPrompt.trim(),
      options: [optA.trim(), optB.trim(), optC.trim(), optD.trim()],
      correctIndex,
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

    setSaving(true);
    const res = await createSatExam({
      title,
      subjectSlug,
      gradeCategory,
      durationMinutes,
      maxTabSwitches,
      linkedOlympiadId: linkedOlympiadId || null,
      questions,
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.error || "Testni saqlashda xatolik yuz berdi.");
      return;
    }

    setTitle("");
    setLinkedOlympiadId("");
    setQuestions([]);
    setSuccess("Yangi onlayn test muvaffaqiyatli yaratildi va saytga chiqarildi!");
  };

  const examTitleMap = new Map(satExams.map((e) => [e.id, e.title]));
  const sortedAttempts = [...satAttempts].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.timeSpentSeconds - b.timeSpentSeconds;
  });

  return (
    <div className="space-y-6">
      {/* Create SAT Exam Card */}
      <form
        onSubmit={handleCreateExam}
        className="space-y-5 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
      >
        <div>
          <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
            Yangi Onlayn Test yaratish
          </h2>
          <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
            Savollarni JSON orqali bir zumda yuklang yoki qo&apos;lda qo&apos;shing.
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
              placeholder="Masalan: NOVA Matematika Saralash #1"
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
              placeholder="5–11-sinflar"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Vaqt (daqiqa)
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

          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Anti-Cheat rejimi (boshqa saytga o&apos;tganda)
            </label>
            <select
              value={maxTabSwitches}
              onChange={(e) => setMaxTabSwitches(Number(e.target.value))}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value={1}>
                Qattiq rejim — 1 marta chiqsa darhol avtomatik yakunlanadi
              </option>
              <option value={2}>
                Ogohlantirish rejimi — 1-martasida ogohlantirish, 2-martada yakunlanadi
              </option>
            </select>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Kimlar qatnasha oladi? (Olimpiadaga bog&apos;lash)
            </label>
            <select
              value={linkedOlympiadId}
              onChange={(e) => setLinkedOlympiadId(e.target.value)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="">
                Barcha o&apos;quvchilarga ochiq (ro&apos;yxatdan o&apos;tish shart emas)
              </option>
              {olympiads.map((o) => (
                <option key={o.id} value={o.id}>
                  Faqat &quot;{o.title}&quot; olimpiadasiga ro&apos;yxatdan o&apos;tganlar
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Fast JSON Import */}
        <div className="rounded-2xl border border-nova-blue/20 bg-nova-blue/[0.04] p-4 dark:border-nova-gold/25 dark:bg-nova-gold/[0.06]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nova-navy dark:text-nova-gold">
              <FileJson className="h-4 w-4" />
              Tezkor JSON yuklash (ko&apos;p savolni 1 marta nusxalab joylash)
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
            placeholder='[{"prompt":"Savol...","options":["A","B","C","D"],"correctIndex":0}]'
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
          <p className="text-xs font-bold text-nova-navy dark:text-white">
            Yoki qo&apos;lda bitta savol qo&apos;shish
          </p>
          <textarea
            rows={2}
            value={qPrompt}
            onChange={(e) => setQPrompt(e.target.value)}
            placeholder="Savol matnini yozing..."
            className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
          />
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
            <p className="text-xs font-bold text-nova-navy dark:text-white">
              Qo&apos;shilgan savollar ({questions.length} ta):
            </p>
            <div className="max-h-56 space-y-2 overflow-y-auto pr-1">
              {questions.map((q, idx) => (
                <div
                  key={q.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-nova-navy/10 bg-[#F5F6FA] px-3.5 py-2.5 text-xs dark:border-white/10 dark:bg-white/[0.04]"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-nova-navy dark:text-white">
                      {idx + 1}. {q.prompt}
                    </p>
                    <p className="mt-0.5 text-[11px] text-emerald-700 dark:text-emerald-300">
                      To&apos;g&apos;ri: {["A", "B", "C", "D"][q.correctIndex]} —{" "}
                      {q.options[q.correctIndex]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setQuestions((prev) => prev.filter((item) => item.id !== q.id))
                    }
                    className="shrink-0 text-red-500 hover:text-red-700"
                    aria-label="O'chirish"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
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

      {/* Active SAT Exams List */}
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
            {satExams.map((exam) => (
              <div
                key={exam.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div>
                  <p className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
                    {exam.title}
                  </p>
                  <p className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-nova-navy/65 dark:text-white/65">
                    <span>{SUBJECT_LABELS[exam.subjectSlug]}</span>
                    <span>·</span>
                    <span>{exam.questions.length} savol</span>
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
                    {exam.linkedOlympiadId && (
                      <>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-amber-700 dark:text-nova-gold">
                          <Lock className="h-3 w-3" />
                          Faqat ro&apos;yxatdan o&apos;tganlar
                        </span>
                      </>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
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
            ))}
          </div>
        )}
      </div>

      {/* Leaderboard & Anti-Cheat Log */}
      <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
        <div className="flex items-center gap-2">
          <Trophy className="h-5 w-5 text-nova-gold" />
          <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
            Natijalar va Anti-Cheat reytingi ({sortedAttempts.length})
          </h3>
        </div>

        {sortedAttempts.length === 0 ? (
          <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
            Hali birorta o&apos;quvchi test topshirmagan.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {sortedAttempts.map((att, idx) => {
              const pct =
                att.totalQuestions > 0
                  ? Math.round((att.score / att.totalQuestions) * 100)
                  : 0;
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
                    </div>
                    <p className="mt-0.5 text-[11px] text-nova-navy/60 dark:text-white/60">
                      {examTitleMap.get(att.examId) || "Test"} ·{" "}
                      {Math.floor(att.timeSpentSeconds / 60)} daq{" "}
                      {att.timeSpentSeconds % 60} son · {att.submittedAt}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-mono text-sm font-extrabold text-nova-navy dark:text-nova-gold">
                        {att.score}/{att.totalQuestions}
                      </p>
                      <p className="text-[11px] font-semibold text-nova-navy/60 dark:text-white/60">
                        {pct}%
                      </p>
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
