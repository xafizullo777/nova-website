"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, Layers, BookOpen, Trophy, FlaskConical } from "lucide-react";
import { SUBJECT_LIST } from "@/data/subjects";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

const PillarScene3D = dynamic(
  () =>
    import("@/components/three/PillarScene3D").then((m) => m.PillarScene3D),
  {
    ssr: false,
    loading: () => (
      <div className="h-44 w-full animate-pulse rounded-xl bg-nova-navy-deep/80" />
    ),
  }
);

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
            <Button href="/olympiads" variant="gold" size="md">
              Explore Olympiads
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/research" variant="secondary" size="md">
              Research & Innovation
            </Button>
          </>
        }
      />

      {/* Four 3D Department Cards */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Four Core Pillars"
          title="Interactive Scientific Divisions"
          description="Select a department to explore its grade-tiered curriculum tracks, problem-solving methodology, and open academic resources."
        />

        <StaggerGrid className="mt-10 grid gap-8 lg:grid-cols-2">
          {SUBJECT_LIST.map((subject) => (
            <StaggerItem key={subject.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-nova-navy/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-nova-gold/40 hover:shadow-xl dark:border-white/10 dark:bg-nova-navy-light/55">
                <div className="relative h-52 w-full overflow-hidden bg-nova-navy-deep">
                  <PillarScene3D slug={subject.slug} compact />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-nova-navy-deep/90 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <Badge variant="gold">{subject.badgeText}</Badge>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-nova-white/75">
                      {subject.tracks.length} Grade Tiers
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                      {subject.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-nova-blue dark:text-nova-gold">
                      {subject.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                      {subject.shortDescription}
                    </p>

                    <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                      {subject.tracks.map((track) => (
                        <div
                          key={track.grade}
                          className="rounded-xl border border-nova-navy/10 bg-nova-navy/[0.025] p-3 dark:border-white/10 dark:bg-white/[0.03]"
                        >
                          <p className="text-[11px] font-bold uppercase tracking-wider text-nova-gold">
                            Grades {track.grade}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs font-medium text-nova-navy/80 dark:text-nova-white/80">
                            {track.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-nova-navy/10 pt-5 dark:border-white/10">
                    <span className="text-xs text-nova-navy/60 dark:text-nova-white/60">
                      {subject.resources.length} structured study resources
                    </span>
                    <Link
                      href={`/subjects/${subject.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-nova-blue transition group-hover:text-nova-gold dark:text-nova-gold"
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
          <div className="grid gap-5 rounded-3xl border border-nova-navy/10 bg-white p-8 dark:border-white/10 dark:bg-nova-navy-light/40 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nova-blue/15 text-nova-blue dark:text-nova-gold">
                <Layers className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                  Progressive Tiers
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-nova-white/70">
                  Every department scales cleanly across Grades 5–6, Grades 7–8,
                  and Grades 9–11.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nova-gold/15 text-nova-gold">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                  Olympiad Integration
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-nova-white/70">
                  Curriculum modules map directly to seasonal NOVA olympiad
                  syllabi and problem-solving camps.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nova-cyan/15 text-nova-blue dark:text-nova-cyan">
                <FlaskConical className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                  Research Mentorship
                </h3>
                <p className="mt-1 text-sm text-nova-navy/70 dark:text-nova-white/70">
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
            className="inline-flex items-center gap-2 text-sm font-semibold text-nova-blue hover:text-nova-gold dark:text-nova-gold"
          >
            <BookOpen className="h-4 w-4" />
            View Full Academic Programs & Study Calendar
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
