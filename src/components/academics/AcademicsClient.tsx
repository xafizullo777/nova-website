"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  Library,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import type { AcademicCategory, AcademicProgram } from "@/types";
import { SAMPLE_ACADEMIC_PROGRAMS } from "@/data/academics";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";

const CATEGORIES: Array<AcademicCategory | "Barchasi"> = [
  "Barchasi",
  "Qo‘shimcha darslar",
  "Seminarlar",
  "Master-klasslar",
  "Kitoblar va resurslar",
  "Mantiqiy fikrlash",
];

const CATEGORY_ICONS: Record<AcademicCategory, React.ReactNode> = {
  "Qo‘shimcha darslar": <GraduationCap className="h-5 w-5" />,
  Seminarlar: <BookOpen className="h-5 w-5" />,
  "Master-klasslar": <Sparkles className="h-5 w-5" />,
  "Kitoblar va resurslar": <Library className="h-5 w-5" />,
  "Mantiqiy fikrlash": <Lightbulb className="h-5 w-5" />,
};

export function AcademicsClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    AcademicCategory | "Barchasi"
  >("Barchasi");
  const [activeProgram, setActiveProgram] = useState<AcademicProgram | null>(null);

  const programs = useMemo(() => {
    if (selectedCategory === "Barchasi") return SAMPLE_ACADEMIC_PROGRAMS;
    return SAMPLE_ACADEMIC_PROGRAMS.filter(
      (item) => item.category === selectedCategory
    );
  }, [selectedCategory]);

  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-10">
        <SectionHeader
          eyebrow="Learn • Akademik ta'lim"
          title="Qo‘shimcha Darslar, Seminarlar va Resurslar"
          description="Maktab o‘quvchilarining fanlar bo‘yicha chuqur poydevor egallashi uchun tizimli darslar, ilmiy seminarlar, master-klasslar, saralangan kitoblar va mantiqiy fikrlash mashg‘ulotlari."
        />

        <SampleNotice />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2" role="group" aria-label="Akademik dastur toifalari">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors nova-focus-ring ${
                selectedCategory === cat
                  ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                  : "bg-nova-navy/5 text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        {programs.length === 0 ? (
          <EmptyState
            title="Dastur topilmadi"
            description="Tanlangan toifa bo‘yicha hozircha namuna dastur mavjud emas."
            actionLabel="Barcha dasturlar"
            onAction={() => setSelectedCategory("Barchasi")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog) => (
              <article
                key={prog.id}
                className="nova-card nova-card-hover p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold">
                      {CATEGORY_ICONS[prog.category]}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="neutral">
                        {prog.audience === "Barcha sinflar"
                          ? prog.audience
                          : `${prog.audience}-sinf`}
                      </Badge>
                      <Badge variant="sample">Namuna</Badge>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                      {prog.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                      {prog.title}
                    </h3>
                  </div>

                  <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                    {prog.summary}
                  </p>

                  <ul className="space-y-2 border-t border-nova-navy/8 dark:border-white/10 pt-3.5">
                    {prog.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2 text-xs sm:text-sm text-nova-navy/80 dark:text-nova-white/80"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-between border-t border-nova-navy/8 dark:border-white/10 pt-4">
                  <span className="text-xs text-nova-navy/60 dark:text-nova-white/60">
                    {prog.scheduleFormat}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveProgram(prog)}
                  >
                    Batafsil
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(activeProgram)}
        onClose={() => setActiveProgram(null)}
        title={activeProgram?.title ?? ""}
        subtitle={
          activeProgram
            ? `${activeProgram.category} • ${activeProgram.scheduleFormat}`
            : undefined
        }
      >
        {activeProgram && (
          <div className="space-y-5 text-sm text-nova-navy/80 dark:text-nova-white/80">
            <div className="flex flex-wrap gap-2">
              <Badge variant="gold">{activeProgram.category}</Badge>
              <Badge variant="sample">Namuna dastur</Badge>
            </div>
            <p className="leading-relaxed">{activeProgram.summary}</p>
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                Kutilayotgan akademik natijalar
              </p>
              <ul className="space-y-2">
                {activeProgram.outcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setActiveProgram(null)}
              >
                Yopish
              </Button>
              <Button
                href="/olympiads"
                variant="primary"
                size="sm"
                onClick={() => setActiveProgram(null)}
              >
                Olimpiadalarga o‘tish
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
