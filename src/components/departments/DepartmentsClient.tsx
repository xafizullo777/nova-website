"use client";

import Link from "next/link";
import { ArrowRight, Layers, BookOpen, Trophy, FlaskConical } from "lucide-react";
import { SUBJECT_LIST } from "@/data/subjects";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SubjectArt } from "@/components/subjects/SubjectArt";
import type { SubjectSlug } from "@/types";

const PASTEL_ACCENT: Record<SubjectSlug, string> = {
  mathematics: "bg-[#EFF4FF]/65 dark:bg-blue-950/25",
  physics: "bg-[#FEF8EC]/70 dark:bg-amber-950/25",
  english: "bg-[#F6F0FF]/70 dark:bg-purple-950/25",
  programming: "bg-[#ECFDF5]/70 dark:bg-emerald-950/25",
};

export function DepartmentsClient() {
  return (
    <div>
      <PageHero
        eyebrow="Academic Architecture"
        title="Academic Departments"
        description="Four specialized scientific pillars—Mathematics, Physics, English, and Programming—structured across progressive grade tiers for olympiad mastery and independent research."
        badgeText="Grades 5–6 • 7–8 • 9–11"
        actions={
          <>
            <Button href="/olympiads" variant="primary" size="md">
              Explore Olympiads
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/research" variant="outline" size="md">
              Research &amp; Innovation
            </Button>
          </>
        }
      />

      {/* Four Department Bento Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Four Core Pillars"
          title="Interactive Scientific Divisions"
          description="Select a department to explore its grade-tiered curriculum tracks, problem-solving methodology, and open academic resources."
        />

        <StaggerGrid className="mt-10 grid gap-8 lg:grid-cols-2">
          {SUBJECT_LIST.map((subject) => (
            <StaggerItem key={subject.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-nova-navy/[0.08] bg-white shadow-academic transition-all duration-300 hover:-translate-y-1 hover:border-nova-blue/35 hover:shadow-academic-lg dark:border-white/10 dark:bg-[#101B32]/85 dark:hover:border-nova-gold/40">
                <div className="relative h-44 w-full overflow-hidden bg-[#0F1B33]">
                  <SubjectArt slug={subject.slug} compact />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F1B33]/90 via-transparent to-transparent" />
                  <div className="absolute left-5 top-4">
                    <SubjectSticker subject={subject.slug} size="md" />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <Badge variant="gold">{subject.badgeText}</Badge>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80">
                      {subject.tracks.length} Grade Tiers
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                      {subject.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-nova-blue dark:text-nova-gold">
                      {subject.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-white/75">
                      {subject.shortDescription}
                    </p>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                      {subject.tracks.map((track) => (
                        <div
                          key={track.grade}
                          className={`rounded-2xl border border-nova-navy/[0.07] p-3 dark:border-white/10 ${PASTEL_ACCENT[subject.slug]}`}
                        >
                          <p className="text-[11px] font-bold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                            Grades {track.grade}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs font-medium text-nova-navy/80 dark:text-white/80">
                            {track.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-nova-navy/[0.08] pt-5 dark:border-white/10">
                    <span className="text-xs text-nova-navy/60 dark:text-white/60">
                      {subject.resources.length} structured study resources
                    </span>
                    <Link
                      href={`/subjects/${subject.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-nova-blue transition group-hover:text-nova-navy dark:text-nova-gold dark:group-hover:text-nova-gold-soft"
                    >
                      Enter Department
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Cross-Departmental Pathway */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="grid gap-5 rounded-3xl border border-nova-navy/[0.08] bg-white p-8 shadow-academic dark:border-white/10 dark:bg-[#101B32]/85 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-nova-blue/12 text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-nova-navy dark:text-white">
                  Progressive Tiers
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-white/70">
                  Every department scales cleanly across Grades 5–6, Grades 7–8,
                  and Grades 9–11.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-nova-gold/18 text-nova-gold-deep dark:text-nova-gold">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-nova-navy dark:text-white">
                  Olympiad Integration
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-white/70">
                  Curriculum modules map directly to seasonal NOVA olympiad
                  syllabi and problem-solving camps.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-nova-navy dark:text-white">
                  Research Mentorship
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-white/70">
                  Advanced students transition from subject mastery into
                  faculty-advised papers and technical prototypes.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="mt-8 flex justify-center">
          <Link
            href="/academics"
            className="inline-flex items-center gap-2 text-sm font-bold text-nova-blue hover:text-nova-navy dark:text-nova-gold"
          >
            <BookOpen className="h-4 w-4" />
            View Full Academic Programs &amp; Study Calendar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
