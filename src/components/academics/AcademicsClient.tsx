"use client";

import { CheckCircle2, Clock, GraduationCap, ArrowRight } from "lucide-react";
import { SAMPLE_ACADEMIC_PROGRAMS } from "@/data/academics";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export function AcademicsClient() {
  return (
    <div>
      <PageHero
        eyebrow="Curriculum & Workshops"
        title="Academic Programs"
        description="Structured seminars, intensive olympiad preparation tracks, logic workshops, and guided research clinics across Grades 5–11."
        badgeText="Structured Preparation"
        actions={
          <>
            <Button href="/departments" variant="gold" size="md">
              Explore Departments
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/olympiads" variant="secondary" size="md">
              View Olympiads
            </Button>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SampleNotice message="Sample program structures illustrate NOVA academic formats. Official cohort schedules and mentor assignments will be announced inside the Student Dashboard." />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {SAMPLE_ACADEMIC_PROGRAMS.map((program) => (
            <article
              key={program.id}
              className="flex flex-col justify-between rounded-2xl border border-nova-navy/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-nova-gold/40 hover:shadow-lg dark:border-white/10 dark:bg-nova-navy-light/55"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="gold">{program.category}</Badge>
                  {program.isSample && (
                    <span className="rounded-md border border-nova-navy/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nova-navy/55 dark:border-white/15 dark:text-nova-white/55">
                      Sample
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                  {program.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                  {program.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-nova-navy/10 pt-4 dark:border-white/10">
                  {program.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-xs leading-relaxed text-nova-navy/80 dark:text-nova-white/80"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-nova-gold" />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-nova-navy/10 pt-4 text-xs text-nova-navy/65 dark:border-white/10 dark:text-nova-white/65">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-nova-gold" />
                  Audience: {program.audience}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-nova-gold" />
                  {program.scheduleFormat}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
