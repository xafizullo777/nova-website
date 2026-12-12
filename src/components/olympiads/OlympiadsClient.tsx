"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { Search, SlidersHorizontal, Trophy } from "lucide-react";
import type { GradeCategory, OlympiadItem, SubjectSlug } from "@/types";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SUBJECT_LIST } from "@/data/subjects";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { EmptyState } from "@/components/ui/EmptyState";
import { CardSkeleton } from "@/components/ui/Skeleton";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";

const GRADE_FILTERS: { label: string; value: GradeCategory | "all" }[] = [
  { label: "All Grades", value: "all" },
  { label: "Grades 5–6", value: "5–6" },
  { label: "Grades 7–8", value: "7–8" },
  { label: "Grades 9–11", value: "9–11" },
];

export function OlympiadsClient() {
  const [selectedSubject, setSelectedSubject] = useState<SubjectSlug | "all">(
    "all"
  );
  const [selectedGrade, setSelectedGrade] = useState<GradeCategory | "all">(
    "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(
    null
  );
  const [isFiltering, setIsFiltering] = useState(false);
  const filterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (filterTimerRef.current) {
        clearTimeout(filterTimerRef.current);
      }
    };
  }, []);

  const triggerFilterPulse = () => {
    if (filterTimerRef.current) {
      clearTimeout(filterTimerRef.current);
    }
    setIsFiltering(true);
    filterTimerRef.current = setTimeout(() => {
      setIsFiltering(false);
      filterTimerRef.current = null;
    }, 140);
  };

  const filteredOlympiads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SAMPLE_OLYMPIADS.filter((item) => {
      const matchSubject =
        selectedSubject === "all" || item.subjectSlug === selectedSubject;
      const matchGrade =
        selectedGrade === "all" || item.gradeCategory === selectedGrade;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.subjectName.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.topics.some((t) => t.toLowerCase().includes(q));
      return matchSubject && matchGrade && matchQuery;
    });
  }, [selectedSubject, selectedGrade, searchQuery]);

  const resetFilters = () => {
    setSelectedSubject("all");
    setSelectedGrade("all");
    setSearchQuery("");
  };

  return (
    <div>
      <PageHero
        eyebrow="Academic Competitions"
        title="NOVA Olympiads"
        description="Structured, fair, and transparent academic olympiads across Mathematics, Physics, English, and Programming for Grades 5–6, 7–8, and 9–11."
        badgeText="4 Subjects • 3 Grade Tiers"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SampleNotice message="Sample olympiad structures are shown below to illustrate format, rules, and grade divisions. Official dates, verified rankings, and winners will be published once announced by the NOVA Olympiad Committee." />

        {/* Filter Bar */}
        <div className="mt-8 rounded-2xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-nova-navy-light/50">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-nova-white/40" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by olympiad title, subject, or topic..."
                aria-label="Search olympiads"
                className="w-full rounded-xl border border-nova-navy/15 bg-transparent py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none transition focus:border-nova-gold dark:border-white/15 dark:text-nova-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-nova-navy/60 dark:text-nova-white/60">
                <SlidersHorizontal className="h-3.5 w-3.5 text-nova-gold" />
                Grade:
              </span>
              {GRADE_FILTERS.map((grade) => (
                <button
                  key={grade.value}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(grade.value);
                    triggerFilterPulse();
                  }}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    selectedGrade === grade.value
                      ? "bg-nova-gold text-nova-navy"
                      : "border border-nova-navy/15 text-nova-navy/75 hover:border-nova-gold/50 dark:border-white/15 dark:text-nova-white/75"
                  }`}
                >
                  {grade.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-nova-navy/10 pt-4 dark:border-white/10">
            <button
              type="button"
              onClick={() => {
                setSelectedSubject("all");
                triggerFilterPulse();
              }}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedSubject === "all"
                  ? "bg-nova-blue text-nova-white"
                  : "bg-nova-navy/[0.04] text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/[0.05] dark:text-nova-white/75 dark:hover:bg-white/10"
              }`}
            >
              All Subjects
            </button>
            {SUBJECT_LIST.map((subj) => (
              <button
                key={subj.slug}
                type="button"
                onClick={() => {
                  setSelectedSubject(subj.slug);
                  triggerFilterPulse();
                }}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedSubject === subj.slug
                    ? "bg-nova-blue text-nova-white"
                    : "bg-nova-navy/[0.04] text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/[0.05] dark:text-nova-white/75 dark:hover:bg-white/10"
                }`}
              >
                {subj.shortTitle}
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-nova-navy/60 dark:text-nova-white/60">
          <span className="inline-flex items-center gap-1.5">
            <Trophy className="h-3.5 w-3.5 text-nova-gold" />
            Showing <strong>{filteredOlympiads.length}</strong> olympiad
            {filteredOlympiads.length === 1 ? "" : "s"}
          </span>
          {(selectedSubject !== "all" ||
            selectedGrade !== "all" ||
            searchQuery.trim()) && (
            <button
              type="button"
              onClick={resetFilters}
              className="font-semibold text-nova-blue hover:text-nova-gold dark:text-nova-gold"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="mt-6">
          {isFiltering ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((idx) => (
                <CardSkeleton key={idx} />
              ))}
            </div>
          ) : filteredOlympiads.length === 0 ? (
            <EmptyState
              title="No matching olympiads found"
              description="Try clearing your search query or switching to a different subject or grade group."
              actionLabel="Reset All Filters"
              onAction={resetFilters}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
      </section>

      <OlympiadDetailModal
        olympiad={activeOlympiad}
        onClose={() => setActiveOlympiad(null)}
      />
    </div>
  );
}
