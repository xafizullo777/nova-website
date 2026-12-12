"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  GraduationCap,
  CheckCircle2,
  ShieldAlert,
  BookOpen,
  ArrowRight,
  Info,
} from "lucide-react";
import type { OlympiadItem } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";

interface OlympiadDetailModalProps {
  olympiad: OlympiadItem | null;
  onClose: () => void;
}

export function OlympiadDetailModal({
  olympiad,
  onClose,
}: OlympiadDetailModalProps) {
  if (!olympiad) return null;

  return (
    <Modal
      isOpen={Boolean(olympiad)}
      onClose={onClose}
      title={olympiad.title}
      subtitle={`${olympiad.subjectName} • Grades ${olympiad.gradeCategory}`}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="gold">{olympiad.subjectName}</Badge>
          <Badge variant="blue">{olympiad.status}</Badge>
          {olympiad.isSample && (
            <Badge variant="neutral">Sample Competition Structure</Badge>
          )}
        </div>

        <p className="text-sm leading-relaxed text-nova-navy/80 dark:text-nova-white/80">
          {olympiad.description}
        </p>

        {/* Key Metadata Grid */}
        <div className="grid gap-3 rounded-2xl border border-nova-navy/10 bg-nova-navy/[0.025] p-4 text-xs dark:border-white/10 dark:bg-white/[0.03] sm:grid-cols-3">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-nova-white">
                Grade Group
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-nova-white/70">
                Grades {olympiad.gradeCategory}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-nova-white">
                Schedule
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-nova-white/70">
                {olympiad.startDate}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-nova-white">
                Format &amp; Duration
              </p>
              <p className="mt-0.5 text-nova-navy/70 dark:text-nova-white/70">
                {olympiad.format} ({olympiad.duration})
              </p>
            </div>
          </div>
        </div>

        {/* Topics */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
            <BookOpen className="h-3.5 w-3.5 text-nova-gold" />
            Core Syllabus Topics
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {olympiad.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-lg border border-nova-navy/10 bg-nova-navy/[0.03] px-3 py-1.5 text-xs font-medium text-nova-navy/85 dark:border-white/10 dark:bg-white/[0.04] dark:text-nova-white/85"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Competition Stages */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
            Competition Stages
          </h4>
          <ol className="mt-2.5 space-y-2">
            {olympiad.stages.map((stage, idx) => (
              <li
                key={stage}
                className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-nova-white/80"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-nova-gold/20 text-[11px] font-bold text-nova-gold">
                  {idx + 1}
                </span>
                <span>{stage}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Official Rules */}
        <div>
          <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
            <ShieldAlert className="h-3.5 w-3.5 text-nova-gold" />
            Rules &amp; Review Standards
          </h4>
          <ul className="mt-2.5 space-y-2">
            {olympiad.rules.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2 text-sm text-nova-navy/80 dark:text-nova-white/80"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start gap-2.5 rounded-xl border border-nova-blue/20 bg-nova-blue/5 p-3.5 text-xs text-nova-navy/75 dark:border-nova-cyan/20 dark:bg-nova-cyan/5 dark:text-nova-white/75">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-cyan" />
          <span>
            Live olympiad registration, question packs, and verified results
            will open inside your Student Dashboard once official dates are
            published.
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-nova-navy/10 pt-4 dark:border-white/10">
          <Link
            href={`/subjects/${olympiad.subjectSlug}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-nova-blue hover:text-nova-gold dark:text-nova-gold"
          >
            Open {olympiad.subjectName} Preparation Track
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-nova-navy px-4 py-2 text-xs font-semibold text-nova-white transition hover:bg-nova-blue dark:bg-white/10 dark:hover:bg-white/20"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
}
