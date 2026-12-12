"use client";

import React from "react";
import { Calendar, Clock, GraduationCap, Layers, CheckCircle2, Info } from "lucide-react";
import type { OlympiadItem } from "@/types";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

interface OlympiadDetailModalProps {
  olympiad: OlympiadItem | null;
  onClose: () => void;
}

export function OlympiadDetailModal({
  olympiad,
  onClose,
}: OlympiadDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(olympiad)}
      onClose={onClose}
      title={olympiad?.title ?? ""}
      subtitle={
        olympiad
          ? `${olympiad.subjectName} • ${olympiad.gradeCategory}-sinflar • Namuna format`
          : undefined
      }
    >
      {olympiad && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">{olympiad.subjectName}</Badge>
            <Badge variant="gold">{olympiad.gradeCategory}-sinf toifasi</Badge>
            <Badge variant="sample">Namuna ma&apos;lumot</Badge>
            <Badge variant="neutral">{olympiad.status}</Badge>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-nova-navy/80 dark:text-nova-white/80">
            {olympiad.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-nova-navy/10 dark:border-white/10 p-3.5 bg-nova-white/70 dark:bg-nova-navy-deep/50">
              <div className="flex items-center gap-2 text-xs text-nova-navy/60 dark:text-nova-white/60">
                <Calendar className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                Boshlanish sanasi
              </div>
              <div className="mt-1 text-sm font-semibold text-nova-navy dark:text-nova-white">
                {olympiad.startDate}
              </div>
            </div>

            <div className="rounded-xl border border-nova-navy/10 dark:border-white/10 p-3.5 bg-nova-white/70 dark:bg-nova-navy-deep/50">
              <div className="flex items-center gap-2 text-xs text-nova-navy/60 dark:text-nova-white/60">
                <Clock className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                Ro‘yxatdan o‘tish muddati
              </div>
              <div className="mt-1 text-sm font-semibold text-nova-navy dark:text-nova-white">
                {olympiad.registrationDeadline}
              </div>
            </div>

            <div className="rounded-xl border border-nova-navy/10 dark:border-white/10 p-3.5 bg-nova-white/70 dark:bg-nova-navy-deep/50">
              <div className="flex items-center gap-2 text-xs text-nova-navy/60 dark:text-nova-white/60">
                <Layers className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                O‘tkazilish formati
              </div>
              <div className="mt-1 text-sm font-semibold text-nova-navy dark:text-nova-white">
                {olympiad.format}
              </div>
            </div>

            <div className="rounded-xl border border-nova-navy/10 dark:border-white/10 p-3.5 bg-nova-white/70 dark:bg-nova-navy-deep/50">
              <div className="flex items-center gap-2 text-xs text-nova-navy/60 dark:text-nova-white/60">
                <GraduationCap className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                Davomiyligi
              </div>
              <div className="mt-1 text-sm font-semibold text-nova-navy dark:text-nova-white">
                {olympiad.duration}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-nova-blue dark:text-nova-gold">
              Asosiy mavzular doirasi
            </h4>
            <ul className="space-y-2">
              {olympiad.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-nova-white/80"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-nova-blue dark:text-nova-gold">
              Bosqichlar tuzilmasi
            </h4>
            <ol className="space-y-2">
              {olympiad.stages.map((stage) => (
                <li
                  key={stage}
                  className="rounded-lg border border-nova-navy/10 dark:border-white/10 px-3.5 py-2.5 text-sm text-nova-navy/85 dark:text-nova-white/85"
                >
                  {stage}
                </li>
              ))}
            </ol>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl bg-nova-blue/8 dark:bg-nova-gold/10 border border-nova-blue/20 dark:border-nova-gold/25 p-3.5 text-xs text-nova-navy/80 dark:text-nova-white/80">
            <Info className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
            <p className="leading-relaxed">
              Onlayn ro‘yxatdan o‘tish va shaxsiy natijalar moduli platformaning
              keyingi backend bosqichida ishga tushiriladi. Hozircha fan sahifasiga
              o‘tib, tayyorgarlik dasturi bilan tanishishingiz mumkin.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={onClose}>
              Yopish
            </Button>
            <Button
              href={`/subjects/${olympiad.subjectSlug}`}
              variant="gold"
              size="sm"
              onClick={onClose}
            >
              {olympiad.subjectName} fan sahifasiga o‘tish
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
