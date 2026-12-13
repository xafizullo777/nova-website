"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  GraduationCap,
  CheckCircle2,
  ShieldAlert,
  BookOpen,
  ArrowRight,
  Trophy,
} from "lucide-react";
import type { OlympiadItem } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { useAuth } from "@/lib/auth/AuthProvider";

interface OlympiadDetailModalProps {
  olympiad: OlympiadItem | null;
  onClose: () => void;
}

export function OlympiadDetailModal({
  olympiad,
  onClose,
}: OlympiadDetailModalProps) {
  const { user, registrations, registerOlympiad } = useAuth();
  const [busy, setBusy] = useState(false);

  if (!olympiad) return null;

  const isRegistered = registrations.some(
    (r) => r.olympiadId === olympiad.id
  );

  const handleRegister = async () => {
    setBusy(true);
    await registerOlympiad({
      olympiadId: olympiad.id,
      olympiadTitle: olympiad.title,
      subjectSlug: olympiad.subjectSlug,
      gradeCategory: olympiad.gradeCategory,
    });
    setBusy(false);
  };

  return (
    <Modal
      isOpen={Boolean(olympiad)}
      onClose={onClose}
      title={olympiad.title}
      subtitle={`${olympiad.subjectName} • Grades ${olympiad.gradeCategory}`}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <SubjectSticker subject={olympiad.subjectSlug} size="sm" />
          <Badge variant="gold">{olympiad.subjectName}</Badge>
          <Badge variant="blue">{olympiad.status}</Badge>
          {olympiad.isSample && (
            <Badge variant="neutral">Sample Competition Structure</Badge>
          )}
        </div>

        <p className="text-sm leading-relaxed text-nova-navy/80 dark:text-white/80">
          {olympiad.description}
        </p>

        {/* Key Metadata Grid */}
        <div className="grid gap-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 text-xs dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-white">
                Grade Group
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-white/70">
                Grades {olympiad.gradeCategory}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-white">
                Schedule
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-white/70">
                {olympiad.startDate}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-white">
                Format &amp; Duration
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-white/70">
                {olympiad.format} ({olympiad.duration})
              </p>
            </div>
          </div>
        </div>

        {/* Topics */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-white/60">
            <BookOpen className="h-3.5 w-3.5 text-nova-gold" />
            Core Syllabus Topics
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {olympiad.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-nova-navy/10 bg-[#F5F6FA] px-3 py-1.5 text-xs font-medium text-nova-navy/85 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/85"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Competition Stages */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-white/60">
            Competition Stages
          </h4>
          <ol className="mt-2.5 space-y-2">
            {olympiad.stages.map((stage, idx) => (
              <li
                key={stage}
                className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-white/80"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-nova-blue/12 text-[11px] font-bold text-nova-blue dark:bg-nova-gold/20 dark:text-nova-gold">
                  {idx + 1}
                </span>
                <span>{stage}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Official Rules */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-white/60">
            <ShieldAlert className="h-3.5 w-3.5 text-nova-gold" />
            Rules &amp; Review Standards
          </h4>
          <ul className="mt-2.5 space-y-2">
            {olympiad.rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2 text-sm text-nova-navy/80 dark:text-white/80"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Registration Action Box */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-blue/15 bg-[#EFF4FF] p-4 dark:border-nova-gold/25 dark:bg-nova-gold/10">
          {isRegistered ? (
            <>
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Registered! Track this olympiad in your Student Dashboard.</span>
              </div>
              <Link
                href="/dashboard"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-emerald-700"
              >
                Open Dashboard
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          ) : user ? (
            <>
              <div className="text-xs text-nova-navy/75 dark:text-white/80">
                Signed in as <strong>{user.fullName}</strong> (Grade {user.grade}).
              </div>
              <button
                type="button"
                disabled={busy}
                onClick={handleRegister}
                className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
              >
                <Trophy className="h-3.5 w-3.5" />
                {busy ? "Registering..." : "Register for Olympiad"}
              </button>
            </>
          ) : (
            <>
              <div className="text-xs text-nova-navy/75 dark:text-white/80">
                Sign in to register and track this olympiad in your Student
                Dashboard.
              </div>
              <Link
                href="/login"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Sign In to Register
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-nova-navy/10 pt-4 dark:border-white/10">
          <Link
            href={`/subjects/${olympiad.subjectSlug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
          >
            Open {olympiad.subjectName} Preparation Track
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-nova-navy/15 px-4 py-1.5 text-xs font-semibold text-nova-navy transition hover:bg-nova-navy/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
