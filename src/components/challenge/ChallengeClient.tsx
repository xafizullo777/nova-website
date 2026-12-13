"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  HelpCircle,
  Lock,
  Send,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { useAuth, type ChallengeItem } from "@/lib/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const SUBJECT_LABELS: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function ChallengeClient() {
  const {
    user,
    challenges,
    challengeSubmissions,
    leaderboardChallengeScores,
    submitChallengeAnswer,
  } = useAuth();

  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState<Record<string, boolean>>({});
  const [submittingId, setSubmittingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<
    Record<string, { ok: boolean; msg: string }>
  >({});
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const visibleChallenges = useMemo(() => {
    const active = challenges.filter((c) => c.isActive);
    if (subjectFilter === "all") return active;
    return active.filter((c) => c.subjectSlug === subjectFilter);
  }, [challenges, subjectFilter]);

  const getSolvedCount = (challengeId: string) =>
    leaderboardChallengeScores.filter(
      (s) => s.challengeId === challengeId && s.isCorrect
    ).length;

  const getMySubmission = (challengeId: string) => {
    if (!user) return undefined;
    return challengeSubmissions.find(
      (s) => s.challengeId === challengeId && s.userId === user.id
    );
  };

  const handleSubmit = async (ch: ChallengeItem) => {
    const val = (answers[ch.id] || "").trim();
    if (!val) {
      setFeedback((prev) => ({
        ...prev,
        [ch.id]: { ok: false, msg: "Avval javobingizni kiriting." },
      }));
      return;
    }
    setSubmittingId(ch.id);
    const res = await submitChallengeAnswer({
      challengeId: ch.id,
      answer: val,
    });
    setSubmittingId(null);

    if (!res.ok) {
      setFeedback((prev) => ({
        ...prev,
        [ch.id]: { ok: false, msg: res.error || "Xatolik yuz berdi." },
      }));
      return;
    }

    if (res.isCorrect) {
      setFeedback((prev) => ({
        ...prev,
        [ch.id]: {
          ok: true,
          msg: `Barakalla! To'g'ri javob — +${res.pointsAwarded} ball reytingingizga qo'shildi.`,
        },
      }));
    } else {
      setFeedback((prev) => ({
        ...prev,
        [ch.id]: {
          ok: false,
          msg: "Afsus, javob noto'g'ri. Yechim izohini pastda ko'rishingiz mumkin.",
        },
      }));
    }
  };

  return (
    <div className="nova-container py-8 sm:py-12">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-nova-navy via-[#13294B] to-[#1A3A6C] p-6 text-white shadow-xl sm:p-9">
        <div className="relative z-10 max-w-2xl space-y-3">
          <Badge variant="gold">
            <Target className="mr-1.5 h-3.5 w-3.5" />
            HAFTALIK CHALLENGE
          </Badge>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
            Hafta Olimpiada Masalalari
          </h1>
          <p className="text-sm leading-relaxed text-white/80 sm:text-base">
            Har hafta qo&apos;yiladigan qiziqarli masalalarni yeching — har bir
            to&apos;g&apos;ri javob ham{" "}
            <strong className="text-white">shaxsiy sinf reytingingizga</strong>,
            ham <strong className="text-nova-gold">Sinflar bellashuviga</strong>{" "}
            ball qo&apos;shadi.
          </p>
        </div>
      </div>

      {/* Subject Filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: "all", label: "Barchasi" },
          { id: "mathematics", label: "Matematika" },
          { id: "physics", label: "Fizika" },
          { id: "english", label: "Ingliz tili" },
          { id: "programming", label: "Dasturlash" },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSubjectFilter(f.id)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              subjectFilter === f.id
                ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                : "border border-nova-navy/15 bg-white text-nova-navy/80 hover:border-nova-blue/40 dark:border-white/15 dark:bg-white/5 dark:text-white/80"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Challenges List */}
      {visibleChallenges.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-nova-navy/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#101B32]">
          <Sparkles className="mx-auto h-10 w-10 text-nova-blue/50 dark:text-nova-gold/60" />
          <h2 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
            Hozircha faol haftalik masala yo&apos;q
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
            Admin yangi Haftalik Challenge qo&apos;shishi bilan shu yerda
            ko&apos;rinadi. Ungacha onlayn olimpiada testlarini ishlab
            turishingiz mumkin.
          </p>
          <Link
            href="/olympiads"
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white hover:bg-nova-blue/90"
          >
            Olimpiadalarga o&apos;tish
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {visibleChallenges.map((ch) => {
            const mySub = getMySubmission(ch.id);
            const solvedCount = getSolvedCount(ch.id);
            const fb = feedback[ch.id];

            return (
              <div
                key={ch.id}
                className="flex flex-col justify-between rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32] sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">
                        {SUBJECT_LABELS[ch.subjectSlug] || ch.subjectSlug}
                      </Badge>
                      <span className="rounded-full bg-nova-navy/[0.06] px-2.5 py-1 text-[11px] font-semibold text-nova-navy/70 dark:bg-white/10 dark:text-white/75">
                        {ch.gradeCategory}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-nova-gold/20 px-3 py-1 text-xs font-extrabold text-amber-800 dark:text-nova-gold">
                      <Trophy className="h-3.5 w-3.5" />+{ch.points} ball
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white sm:text-xl">
                    {ch.title}
                  </h2>

                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-nova-navy/85 dark:text-white/85">
                    {ch.prompt}
                  </p>

                  {ch.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setZoomImage(ch.imageUrl || null)}
                      className="mt-3 block w-full overflow-hidden rounded-2xl border border-nova-navy/10 bg-nova-navy/[0.02] dark:border-white/10"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={ch.imageUrl}
                        alt={ch.title}
                        className="max-h-64 w-full object-contain"
                      />
                    </button>
                  )}

                  {ch.hint && !mySub && (
                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() =>
                          setShowHint((prev) => ({
                            ...prev,
                            [ch.id]: !prev[ch.id],
                          }))
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                      >
                        <HelpCircle className="h-3.5 w-3.5" />
                        {showHint[ch.id]
                          ? "Yordamni yashirish"
                          : "Kichik yordam (Hint)"}
                      </button>
                      {showHint[ch.id] && (
                        <p className="mt-1.5 rounded-xl bg-nova-blue/[0.06] p-3 text-xs text-nova-navy/80 dark:bg-white/10 dark:text-white/80">
                          {ch.hint}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Answer / Result Footer */}
                <div className="mt-5 border-t border-nova-navy/10 pt-4 dark:border-white/10">
                  <div className="mb-3 flex items-center justify-between text-xs text-nova-navy/60 dark:text-white/60">
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {solvedCount} kishi to&apos;g&apos;ri topdi
                    </span>
                    <span>{ch.createdAt}</span>
                  </div>

                  {!user ? (
                    <Link
                      href="/login"
                      className="flex w-full items-center justify-center gap-2 rounded-2xl bg-nova-navy px-4 py-3 text-xs font-bold text-white hover:bg-nova-navy/90 dark:bg-nova-gold dark:text-nova-navy"
                    >
                      <Lock className="h-3.5 w-3.5" />
                      Javob yuborish uchun tizimga kiring
                    </Link>
                  ) : mySub ? (
                    <div className="space-y-2.5">
                      <div
                        className={`flex items-start gap-2.5 rounded-2xl p-3.5 text-xs font-semibold ${
                          mySub.isCorrect
                            ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300"
                        }`}
                      >
                        {mySub.isCorrect ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                        ) : (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                        )}
                        <div>
                          <div>
                            {mySub.isCorrect
                              ? `To'g'ri topdingiz! (+${mySub.pointsAwarded} ball)`
                              : "Javob noto'g'ri chiqdi."}
                          </div>
                          <div className="mt-0.5 opacity-80">
                            Sizning javobingiz: <strong>{mySub.answer}</strong>
                          </div>
                        </div>
                      </div>

                      {ch.explanation && (
                        <div className="rounded-2xl bg-nova-navy/[0.04] p-3.5 text-xs leading-relaxed text-nova-navy/80 dark:bg-white/[0.06] dark:text-white/80">
                          <span className="font-bold">Yechim izohi: </span>
                          {ch.explanation}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={answers[ch.id] || ""}
                          onChange={(e) =>
                            setAnswers((prev) => ({
                              ...prev,
                              [ch.id]: e.target.value,
                            }))
                          }
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleSubmit(ch);
                          }}
                          placeholder="Javobingizni yozing (masalan: 42 yoki 7/2)"
                          className="w-full rounded-2xl border border-nova-navy/15 bg-nova-navy/[0.02] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
                        />
                        <button
                          type="button"
                          disabled={submittingId === ch.id}
                          onClick={() => handleSubmit(ch)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-nova-blue px-4 py-2.5 text-xs font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {submittingId === ch.id ? "..." : "Yuborish"}
                        </button>
                      </div>
                      {fb && (
                        <p
                          className={`text-xs font-semibold ${
                            fb.ok
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-rose-600 dark:text-rose-400"
                          }`}
                        >
                          {fb.msg}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Image Lightbox */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoomImage(null)}
            aria-label="Yopish"
            className="fixed right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={zoomImage}
            alt="Masala rasmi"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
