"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Award,
  Crown,
  Medal,
  School,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { formatPoints, normalizeGradeNumber } from "@/lib/exams/scoring";
import { Badge } from "@/components/ui/Badge";

const GRADES = ["5", "6", "7", "8", "9", "10", "11"] as const;

interface StudentStanding {
  userId: string;
  studentName: string;
  grade: string;
  examPoints: number;
  challengePoints: number;
  totalPoints: number;
  examsCount: number;
  challengesSolved: number;
}

interface ClassStanding {
  grade: string;
  totalPoints: number;
  examPoints: number;
  challengePoints: number;
  activeStudents: number;
  avgPoints: number;
  topStudentName: string | null;
}

function getLeague(points: number): { label: string; tone: string } {
  if (points >= 80) {
    return {
      label: "Oltin liga",
      tone: "bg-nova-gold/20 text-amber-800 dark:text-nova-gold",
    };
  }
  if (points >= 35) {
    return {
      label: "Kumush liga",
      tone: "bg-slate-200/80 text-slate-700 dark:bg-white/15 dark:text-slate-200",
    };
  }
  return {
    label: "Bronza liga",
    tone: "bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300",
  };
}

export function LeaderboardClient() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") === "classes" ? "classes" : "grade";

  const { user, leaderboardExamScores, leaderboardChallengeScores } = useAuth();
  const [activeTab, setActiveTab] = useState<"grade" | "classes">(initialTab);

  // Aggregate real scores per student (keeping grade strictly separated)
  const studentStandings = useMemo<StudentStanding[]>(() => {
    const map = new Map<string, StudentStanding>();

    for (const e of leaderboardExamScores) {
      const grade = normalizeGradeNumber(e.studentGrade);
      if (!grade) continue;
      const key = `${e.userId}__${grade}`;
      const cur = map.get(key) || {
        userId: e.userId,
        studentName: e.studentName,
        grade,
        examPoints: 0,
        challengePoints: 0,
        totalPoints: 0,
        examsCount: 0,
        challengesSolved: 0,
      };
      cur.examPoints += e.weightedScore;
      cur.totalPoints += e.weightedScore;
      cur.examsCount += 1;
      map.set(key, cur);
    }

    for (const c of leaderboardChallengeScores) {
      if (!c.isCorrect || c.pointsAwarded <= 0) continue;
      const grade = normalizeGradeNumber(c.studentGrade);
      if (!grade) continue;
      const key = `${c.userId}__${grade}`;
      const cur = map.get(key) || {
        userId: c.userId,
        studentName: c.studentName,
        grade,
        examPoints: 0,
        challengePoints: 0,
        totalPoints: 0,
        examsCount: 0,
        challengesSolved: 0,
      };
      cur.challengePoints += c.pointsAwarded;
      cur.totalPoints += c.pointsAwarded;
      cur.challengesSolved += 1;
      map.set(key, cur);
    }

    return Array.from(map.values()).sort(
      (a, b) =>
        b.totalPoints - a.totalPoints ||
        b.challengesSolved - a.challengesSolved ||
        b.examsCount - a.examsCount
    );
  }, [leaderboardExamScores, leaderboardChallengeScores]);

  // Default selected grade: logged-in student's grade -> first grade with data -> "10"
  const defaultGrade = useMemo(() => {
    const userGrade = normalizeGradeNumber(user?.grade);
    if (userGrade) return userGrade;
    if (studentStandings.length > 0) return studentStandings[0].grade;
    return "10";
  }, [user?.grade, studentStandings]);

  const [selectedGrade, setSelectedGrade] = useState<string>(defaultGrade);

  const gradeStandings = useMemo(
    () => studentStandings.filter((s) => s.grade === selectedGrade),
    [studentStandings, selectedGrade]
  );

  // Class vs Class standings (5–11)
  const classStandings = useMemo<ClassStanding[]>(() => {
    const list: ClassStanding[] = GRADES.map((grade) => {
      const members = studentStandings.filter((s) => s.grade === grade);
      const totalPoints = members.reduce((sum, m) => sum + m.totalPoints, 0);
      const examPoints = members.reduce((sum, m) => sum + m.examPoints, 0);
      const challengePoints = members.reduce(
        (sum, m) => sum + m.challengePoints,
        0
      );
      return {
        grade,
        totalPoints,
        examPoints,
        challengePoints,
        activeStudents: members.length,
        avgPoints: members.length > 0 ? totalPoints / members.length : 0,
        topStudentName: members[0]?.studentName || null,
      };
    });

    return list.sort(
      (a, b) =>
        b.totalPoints - a.totalPoints || b.activeStudents - a.activeStudents
    );
  }, [studentStandings]);

  const maxClassPoints = Math.max(
    1,
    ...classStandings.map((c) => c.totalPoints)
  );

  return (
    <div className="nova-container py-8 sm:py-12">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-nova-navy via-[#13294B] to-[#1A3A6C] p-6 text-white shadow-xl sm:p-9">
        <div className="relative z-10 max-w-2xl space-y-3">
          <Badge variant="gold">
            <Trophy className="mr-1.5 h-3.5 w-3.5" />
            NOVA REYTING
          </Badge>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
            Shaxsiy va Sinflararo Reyting
          </h1>
          <p className="text-sm leading-relaxed text-white/80 sm:text-base">
            Adolatli taqqoslash uchun har bir sinf o&apos;quvchilari faqat{" "}
            <strong className="text-white">o&apos;z sinfdoshlari</strong> bilan
            bellashadi. Barcha sinflar o&apos;rtasida esa{" "}
            <strong className="text-nova-gold">Sinflar bellashuvi</strong>{" "}
            yuritiladi.
          </p>
        </div>
      </div>

      {/* Main 2-Tab Switcher (No mixed overall individual ranking) */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveTab("grade")}
          className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all ${
            activeTab === "grade"
              ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
              : "border border-nova-navy/15 bg-white text-nova-navy hover:bg-nova-navy/[0.04] dark:border-white/15 dark:bg-white/5 dark:text-white"
          }`}
        >
          <Medal className="h-4 w-4" />
          Shaxsiy reyting (sinf bo&apos;yicha)
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("classes")}
          className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition-all ${
            activeTab === "classes"
              ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
              : "border border-nova-navy/15 bg-white text-nova-navy hover:bg-nova-navy/[0.04] dark:border-white/15 dark:bg-white/5 dark:text-white"
          }`}
        >
          <School className="h-4 w-4" />
          Sinflar bellashuvi (5–11)
        </button>
      </div>

      {/* TAB 1: Per-Grade Personal Leaderboard */}
      {activeTab === "grade" && (
        <div className="mt-6 space-y-5">
          {/* Grade Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {GRADES.map((g) => {
              const count = studentStandings.filter((s) => s.grade === g).length;
              const isSelected = selectedGrade === g;
              return (
                <button
                  key={g}
                  type="button"
                  onClick={() => setSelectedGrade(g)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isSelected
                      ? "bg-nova-navy text-white shadow-sm dark:bg-white dark:text-nova-navy"
                      : "border border-nova-navy/15 bg-white text-nova-navy/80 hover:border-nova-blue/40 dark:border-white/15 dark:bg-white/5 dark:text-white/80"
                  }`}
                >
                  <span>{g}-sinf</span>
                  {count > 0 && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                        isSelected
                          ? "bg-white/20 text-white dark:bg-nova-navy/15 dark:text-nova-navy"
                          : "bg-nova-navy/10 text-nova-navy/70 dark:bg-white/10 dark:text-white/70"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {gradeStandings.length === 0 ? (
            <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#101B32]">
              <Award className="mx-auto h-10 w-10 text-nova-blue/50 dark:text-nova-gold/60" />
              <h2 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                {selectedGrade}-sinfda hali natijalar yo&apos;q
              </h2>
              <p className="mx-auto mt-1.5 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
                Onlayn olimpiada testlari yoki Haftalik Challenge masalalarini
                ishlagan {selectedGrade}-sinf o&apos;quvchilari shu yerda
                avtomatik ko&apos;rinadi.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/olympiads"
                  className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white hover:bg-nova-blue/90"
                >
                  Olimpiadalarga o&apos;tish
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href="/challenge"
                  className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 px-5 py-2.5 text-xs font-bold text-nova-navy hover:bg-nova-navy/[0.04] dark:border-white/15 dark:text-white"
                >
                  Haftalik Challenge
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-2.5">
              {gradeStandings.map((student, idx) => {
                const rank = idx + 1;
                const league = getLeague(student.totalPoints);
                const isMe = user?.id === student.userId;

                return (
                  <div
                    key={`${student.userId}-${student.grade}`}
                    className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 transition-all ${
                      isMe
                        ? "border-nova-blue bg-nova-blue/[0.05] dark:border-nova-gold dark:bg-nova-gold/10"
                        : "border-nova-navy/10 bg-white dark:border-white/10 dark:bg-[#101B32]"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold ${
                          rank === 1
                            ? "bg-nova-gold/25 text-amber-800 dark:text-nova-gold"
                            : rank === 2
                              ? "bg-slate-200 text-slate-700 dark:bg-white/15 dark:text-white"
                              : rank === 3
                                ? "bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-300"
                                : "bg-nova-navy/[0.06] text-nova-navy/70 dark:bg-white/10 dark:text-white/70"
                        }`}
                      >
                        {rank === 1 ? <Crown className="h-5 w-5" /> : `#${rank}`}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-display text-sm font-bold text-nova-navy dark:text-white sm:text-base">
                            {student.studentName}
                          </span>
                          {isMe && (
                            <span className="rounded-full bg-nova-blue px-2 py-0.5 text-[10px] font-bold text-white dark:bg-nova-gold dark:text-nova-navy">
                              Siz
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${league.tone}`}
                          >
                            {league.label}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
                          Test: {formatPoints(student.examPoints)} ball (
                          {student.examsCount} ta) · Challenge:{" "}
                          {formatPoints(student.challengePoints)} ball (
                          {student.challengesSolved} ta)
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-display text-lg font-extrabold text-nova-blue dark:text-nova-gold">
                        {formatPoints(student.totalPoints)}
                      </div>
                      <div className="text-[11px] font-semibold text-nova-navy/55 dark:text-white/55">
                        jami ball
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Class vs Class Leaderboard */}
      {activeTab === "classes" && (
        <div className="mt-6 space-y-3">
          {classStandings.map((cls, idx) => {
            const rank = idx + 1;
            const widthPct =
              cls.totalPoints > 0
                ? Math.max(8, Math.round((cls.totalPoints / maxClassPoints) * 100))
                : 0;

            return (
              <div
                key={cls.grade}
                className="rounded-2xl border border-nova-navy/10 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#101B32] sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display text-base font-extrabold ${
                        rank === 1 && cls.totalPoints > 0
                          ? "bg-nova-gold/25 text-amber-800 dark:text-nova-gold"
                          : "bg-nova-navy/[0.06] text-nova-navy dark:bg-white/10 dark:text-white"
                      }`}
                    >
                      {rank === 1 && cls.totalPoints > 0 ? (
                        <Crown className="h-5 w-5" />
                      ) : (
                        `#${rank}`
                      )}
                    </div>
                    <div>
                      <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white sm:text-lg">
                        {cls.grade}-sinf
                      </h3>
                      <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-nova-navy/60 dark:text-white/60">
                        <span className="inline-flex items-center gap-1">
                          <Users className="h-3.5 w-3.5" />
                          {cls.activeStudents} ishtirokchi
                        </span>
                        {cls.activeStudents > 0 && (
                          <span>
                            O&apos;rtacha: {formatPoints(cls.avgPoints)} ball
                          </span>
                        )}
                        {cls.topStudentName && (
                          <span className="inline-flex items-center gap-1 text-nova-blue dark:text-nova-gold">
                            <Target className="h-3.5 w-3.5" />
                            Yetakchi: {cls.topStudentName}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="font-display text-xl font-extrabold text-nova-blue dark:text-nova-gold">
                      {formatPoints(cls.totalPoints)}
                    </div>
                    <div className="text-[11px] font-semibold text-nova-navy/55 dark:text-white/55">
                      sinf balli
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-nova-navy/[0.07] dark:bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      rank === 1
                        ? "bg-gradient-to-r from-nova-blue to-nova-gold"
                        : "bg-nova-blue/75 dark:bg-nova-gold/70"
                    }`}
                    style={{ width: `${widthPct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
