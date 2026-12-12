"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { GradeCategory, OlympiadItem, SubjectSlug } from "@/types";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SUBJECT_LIST } from "@/data/subjects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { OlympiadCard } from "./OlympiadCard";
import { OlympiadDetailModal } from "./OlympiadDetailModal";
import { EmptyState } from "@/components/ui/EmptyState";
import { CardSkeleton } from "@/components/ui/Skeleton";

const GRADE_FILTERS: Array<GradeCategory | "all"> = ["all", "5–6", "7–8", "9–11"];

export function OlympiadsClient() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectSlug | "all">("all");
  const [selectedGrade, setSelectedGrade] = useState<GradeCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isFiltering, setIsFiltering] = useState(false);
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(null);

  const triggerFilterTransition = (callback: () => void) => {
    setIsFiltering(true);
    callback();
    window.setTimeout(() => setIsFiltering(false), 180);
  };

  const filteredOlympiads = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return SAMPLE_OLYMPIADS.filter((item) => {
      const matchesSubject =
        selectedSubject === "all" || item.subjectSlug === selectedSubject;
      const matchesGrade =
        selectedGrade === "all" || item.gradeCategory === selectedGrade;
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.subjectName.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesSubject && matchesGrade && matchesQuery;
    });
  }, [selectedSubject, selectedGrade, searchQuery]);

  const resetFilters = () => {
    setSelectedSubject("all");
    setSelectedGrade("all");
    setSearchQuery("");
  };

  return (
    <div className="py-12 sm:py-16 space-y-12">
      <div className="nova-container space-y-8">
        <SectionHeader
          eyebrow="NOVA Olimpiadalar Tizimi"
          title="Akademik Olimpiadalar va Sinf Toifalari"
          description="To‘rtta asosiy fan bo‘yicha 5–6, 7–8 va 9–11-sinf o‘quvchilari uchun mo‘ljallangan tizimli olimpiada formati. Har bir yo‘nalishning alohida tayyorgarlik dasturi mavjud."
        />

        <SampleNotice />

        {/* Quick Subject Navigation Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SUBJECT_LIST.map((subj) => (
            <Link
              key={subj.slug}
              href={`/subjects/${subj.slug}`}
              className="group nova-card nova-card-hover p-4 flex items-center justify-between gap-3 nova-focus-ring"
            >
              <div>
                <p className="text-xs font-medium text-nova-blue dark:text-nova-gold">
                  {subj.englishName}
                </p>
                <p className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                  {subj.name}
                </p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-nova-navy/45 dark:text-white/45 group-hover:text-nova-blue dark:group-hover:text-nova-gold transition-colors" />
            </Link>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="nova-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-nova-navy/45 dark:text-white/45" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Olimpiada nomi yoki fan bo‘yicha qidirish..."
                aria-label="Olimpiadalarni qidirish"
                className="w-full rounded-xl border border-nova-navy/15 dark:border-white/15 bg-nova-white/60 dark:bg-nova-navy-deep/70 pl-10 pr-4 py-2.5 text-sm text-nova-navy dark:text-nova-white placeholder:text-nova-navy/45 dark:placeholder:text-white/45 nova-focus-ring"
              />
            </div>

            <div className="flex items-center gap-2 text-xs text-nova-navy/65 dark:text-nova-white/65">
              <SlidersHorizontal className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
              <span>Topildi: {filteredOlympiads.length} ta namuna format</span>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between border-t border-nova-navy/8 dark:border-white/10 pt-4">
            {/* Subject filter pills */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Fan bo‘yicha filtrlash">
              <button
                type="button"
                onClick={() =>
                  triggerFilterTransition(() => setSelectedSubject("all"))
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors nova-focus-ring ${
                  selectedSubject === "all"
                    ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                    : "bg-nova-navy/5 text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
                }`}
              >
                Barcha fanlar
              </button>
              {SUBJECT_LIST.map((subj) => (
                <button
                  key={subj.slug}
                  type="button"
                  onClick={() =>
                    triggerFilterTransition(() => setSelectedSubject(subj.slug))
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors nova-focus-ring ${
                    selectedSubject === subj.slug
                      ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                      : "bg-nova-navy/5 text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
                  }`}
                >
                  {subj.name}
                </button>
              ))}
            </div>

            {/* Grade filter pills */}
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Sinf toifasi bo‘yicha filtrlash">
              {GRADE_FILTERS.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() =>
                    triggerFilterTransition(() => setSelectedGrade(grade))
                  }
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors nova-focus-ring ${
                    selectedGrade === grade
                      ? "bg-nova-blue text-white dark:bg-nova-blue-light"
                      : "border border-nova-navy/12 dark:border-white/12 text-nova-navy/75 dark:text-white/75 hover:border-nova-blue dark:hover:border-nova-gold"
                  }`}
                >
                  {grade === "all" ? "Barcha sinflar" : `${grade}-sinf`}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid / Skeleton / EmptyState */}
        {isFiltering ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : filteredOlympiads.length === 0 ? (
          <EmptyState
            title="Mos keluvchi olimpiada topilmadi"
            description="Tanlangan fan, sinf toifasi yoki qidiruv so‘rovi bo‘yicha namuna olimpiada mavjud emas. Filtrlarni tozalab qayta ko‘rishingiz mumkin."
            actionLabel="Filtrlarni tozalash"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredOlympiads.map((olympiad) => (
              <OlympiadCard
                key={olympiad.id}
                olympiad={olympiad}
                onSelect={setActiveOlympiad}
              />
            ))}
          </div>
        )}
      </div>

      <OlympiadDetailModal
        olympiad={activeOlympiad}
        onClose={() => setActiveOlympiad(null)}
      />
    </div>
  );
}
