"use client";

import { Calendar, Clock, GraduationCap, ArrowUpRight } from "lucide-react";
import type { OlympiadItem, OlympiadStatus } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { SubjectSticker } from "@/components/ui/SubjectSticker";

interface OlympiadCardProps {
  olympiad: OlympiadItem;
  onSelect: (olympiad: OlympiadItem) => void;
}

const statusVariantMap: Record<OlympiadStatus, "success" | "blue" | "gold"> = {
  "Registration Open": "success",
  Scheduled: "blue",
  "In Preparation": "gold",
};

export function OlympiadCard({ olympiad, onSelect }: OlympiadCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic transition-all duration-300 hover:-translate-y-0.5 hover:border-nova-blue/35 hover:shadow-academic-lg dark:border-white/10 dark:bg-[#101B32]/85 dark:hover:border-nova-gold/35">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <SubjectSticker subject={olympiad.subjectSlug} size="sm" />
            <div className="flex flex-wrap items-center gap-1.5">
              <Badge variant="gold">{olympiad.subjectName}</Badge>
              <Badge variant={statusVariantMap[olympiad.status]}>
                {olympiad.status}
              </Badge>
            </div>
          </div>
          {olympiad.isSample && (
            <span className="shrink-0 rounded-full border border-nova-navy/12 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nova-navy/55 dark:border-white/15 dark:text-white/55">
              Sample
            </span>
          )}
        </div>

        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-nova-navy transition-colors group-hover:text-nova-blue dark:text-white dark:group-hover:text-nova-gold">
          {olympiad.title}
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
          {olympiad.description}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-nova-navy/[0.08] pt-4 text-xs text-nova-navy/70 dark:border-white/10 dark:text-white/70">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-nova-blue dark:text-nova-gold" />
            <span>
              <strong>Grade Group:</strong> Grades {olympiad.gradeCategory}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-nova-blue dark:text-nova-gold" />
            <span>
              <strong>Schedule:</strong> {olympiad.startDate}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-nova-blue dark:text-nova-gold" />
            <span>
              <strong>Format:</strong> {olympiad.format} ({olympiad.duration})
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-nova-navy/[0.08] pt-4 dark:border-white/10">
        <span className="text-xs text-nova-navy/55 dark:text-white/55">
          Deadline: {olympiad.registrationDeadline}
        </span>
        <button
          type="button"
          onClick={() => onSelect(olympiad)}
          className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-semibold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft"
        >
          View Details
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
