"use client";

import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  ImagePlus,
  Plus,
  Target,
  Trash2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { SubjectSlug } from "@/types";

const SUBJECT_NAMES: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function AdminChallengesTab() {
  const {
    challenges,
    leaderboardChallengeScores,
    createChallenge,
    toggleChallengeActive,
    deleteChallenge,
    uploadMediaImage,
  } = useAuth();

  const [title, setTitle] = useState("");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [gradeCategory, setGradeCategory] = useState("5–11-sinflar");
  const [points, setPoints] = useState("10");
  const [prompt, setPrompt] = useState("");
  const [acceptedAnswersText, setAcceptedAnswersText] = useState("");
  const [hint, setHint] = useState("");
  const [explanation, setExplanation] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg(null);
    const res = await uploadMediaImage(file, "challenges");
    setUploading(false);
    if (res.ok && res.url) {
      setImageUrl(res.url);
    } else {
      setStatusMsg({
        ok: false,
        text: res.error || "Rasmni yuklab bo'lmadi.",
      });
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    const parsedAnswers = acceptedAnswersText
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean);

    setSaving(true);
    const res = await createChallenge({
      title,
      subjectSlug,
      gradeCategory,
      prompt,
      imageUrl,
      acceptedAnswers: parsedAnswers,
      points: Number(points) || 10,
      hint: hint || null,
      explanation: explanation || null,
    });
    setSaving(false);

    if (!res.ok) {
      setStatusMsg({ ok: false, text: res.error || "Xatolik yuz berdi." });
      return;
    }

    setTitle("");
    setPrompt("");
    setAcceptedAnswersText("");
    setHint("");
    setExplanation("");
    setImageUrl(null);
    setStatusMsg({
      ok: true,
      text: "Yangi Haftalik Challenge muvaffaqiyatli qo'shildi!",
    });
  };

  return (
    <div className="space-y-6">
      {/* Create Form */}
      <form
        onSubmit={handleCreate}
        className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32] sm:p-6"
      >
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
          <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
            Yangi Haftalik Challenge qo&apos;shish
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Sarlavha *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: 1-hafta — Sonlar nazariyasi"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Fan
              </label>
              <select
                value={subjectSlug}
                onChange={(e) => setSubjectSlug(e.target.value as SubjectSlug)}
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2.5 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
              >
                <option value="mathematics">Matematika</option>
                <option value="physics">Fizika</option>
                <option value="english">Ingliz tili</option>
                <option value="programming">Dasturlash</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Sinflar
              </label>
              <input
                type="text"
                value={gradeCategory}
                onChange={(e) => setGradeCategory(e.target.value)}
                placeholder="5–11-sinflar"
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2.5 text-xs text-nova-navy dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Ball
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2.5 text-xs text-nova-navy dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
            Masala sharti *
          </label>
          <textarea
            required
            rows={4}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Masala matnini yozing..."
            className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              To&apos;g&apos;ri javob(lar) * (bir nechta bo&apos;lsa | bilan ajrating)
            </label>
            <input
              type="text"
              required
              value={acceptedAnswersText}
              onChange={(e) => setAcceptedAnswersText(e.target.value)}
              placeholder="Masalan: 3.5 | 7/2"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Kichik yordam / Hint (ixtiyoriy)
            </label>
            <input
              type="text"
              value={hint}
              onChange={(e) => setHint(e.target.value)}
              placeholder="Masalan: Qoldiqlar bo'yicha tekshiring"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
            Yechim izohi (ixtiyoriy — o&apos;quvchi javob yuborgandan keyin ko&apos;rinadi)
          </label>
          <textarea
            rows={2}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Qisqacha yechim tushuntirishi..."
            className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        {/* Optional Image Upload */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-nova-navy/25 px-4 py-2 text-xs font-bold text-nova-navy hover:border-nova-blue dark:border-white/25 dark:text-white">
            <ImagePlus className="h-4 w-4" />
            {uploading ? "Yuklanmoqda..." : "Chizma / rasm biriktirish"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          {imageUrl && (
            <div className="flex items-center gap-2 rounded-xl bg-nova-navy/[0.05] px-3 py-1.5 text-xs dark:bg-white/10">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Rasm yuklandi
              </span>
              <button
                type="button"
                onClick={() => setImageUrl(null)}
                className="text-rose-500 hover:text-rose-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {statusMsg && (
          <p
            className={`mt-3 text-xs font-bold ${
              statusMsg.ok
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {statusMsg.text}
          </p>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-nova-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
        >
          <Plus className="h-4 w-4" />
          {saving ? "Saqlanmoqda..." : "Challenge e'lon qilish"}
        </button>
      </form>

      {/* Existing Challenges */}
      <div className="space-y-3">
        <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
          Mavjud Challenge masalalari ({challenges.length})
        </h3>
        {challenges.length === 0 ? (
          <p className="rounded-2xl border border-nova-navy/10 bg-white p-5 text-sm text-nova-navy/60 dark:border-white/10 dark:bg-[#101B32] dark:text-white/60">
            Hali birorta Haftalik Challenge qo&apos;shilmagan.
          </p>
        ) : (
          challenges.map((ch) => {
            const totalSubs = leaderboardChallengeScores.filter(
              (s) => s.challengeId === ch.id
            ).length;
            const correctSubs = leaderboardChallengeScores.filter(
              (s) => s.challengeId === ch.id && s.isCorrect
            ).length;

            return (
              <div
                key={ch.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-white p-4 dark:border-white/10 dark:bg-[#101B32]"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-nova-navy dark:text-white">
                      {ch.title}
                    </span>
                    <span className="rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/20 dark:text-nova-gold">
                      {SUBJECT_NAMES[ch.subjectSlug]}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-nova-gold/20 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:text-nova-gold">
                      <Trophy className="h-3 w-3" />+{ch.points} ball
                    </span>
                  </div>
                  <p className="text-xs text-nova-navy/65 dark:text-white/65">
                    Javob: <strong>{ch.acceptedAnswers.join(" | ")}</strong> ·{" "}
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {correctSubs}/{totalSubs} to&apos;g&apos;ri
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleChallengeActive(ch.id, !ch.isActive)}
                    className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-bold ${
                      ch.isActive
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-white/60"
                    }`}
                  >
                    {ch.isActive ? (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Faol
                      </>
                    ) : (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Yashirin
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteChallenge(ch.id)}
                    className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> O&apos;chirish
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
