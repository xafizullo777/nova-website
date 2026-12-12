"use client";

import React from "react";
import { Calendar, Clock, GraduationCap, ArrowRight } from "lucide-react";
import type { OlympiadItem } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface OlympiadCardProps {
  olympiad: OlympiadItem;
  onSelect: (item: OlympiadItem) => void;
}

export function OlympiadCard({ olympiad, onSelect }: OlympiadCardProps) {
  const statusVariant =
    olympiad.status === "Ro‘yxat ochiq"
      ? "success"
      : olympiad.status === "Rejalashtirilgan"
      ? "blue"
      : "gold";

  return (
    <article className="nova-card nova-card-hover flex flex-col justify-between p-5 sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">{olympiad.subjectName}</Badge>
            <Badge variant="sample">Namuna</Badge>
          </div>
          <Badge variant={statusVariant}>{olympiad.status}</Badge>
        </div>

        <h3 className="font-serif text-xl font-bold leading-snug text-nova-navy dark:text-nova-white">
          {olympiad.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70 line-clamp-3">
          {olympiad.description}
        </p>

        <dl className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl bg-nova-white/80 dark:bg-nova-navy-deep/60 border border-nova-navy/8 dark:border-white/10 p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-nova-navy/65 dark:text-nova-white/65">
              <GraduationCap className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
              Sinf toifasi:
            </dt>
            <dd className="font-semibold text-nova-navy dark:text-nova-white">
              {olympiad.gradeCategory}-sinflar
            </dd>
          </div>

          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-nova-navy/65 dark:text-nova-white/65">
              <Calendar className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
              Boshlanish sanasi:
            </dt>
            <dd className="font-medium text-right text-nova-navy dark:text-nova-white">
              {olympiad.startDate}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-nova-navy/65 dark:text-nova-white/65">
              <Clock className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
              Ro‘yxatdan o‘tish:
            </dt>
            <dd className="font-medium text-right text-nova-navy dark:text-nova-white">
              {olympiad.registrationDeadline}
            </dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 pt-4 border-t border-nova-navy/8 dark:border-white/10 flex items-center justify-between gap-3">
        <span className="text-xs text-nova-navy/60 dark:text-nova-white/60">
          {olympiad.duration}
        </span>
        <Button
          variant="primary"
          size="sm"
          onClick={() => onSelect(olympiad)}
          aria-label={`${olympiad.title} haqida batafsil ma'lumot`}
        >
          Batafsil ma&apos;lumot
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </article>
  );
}
