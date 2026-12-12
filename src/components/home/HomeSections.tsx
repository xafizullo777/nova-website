"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Compass,
  FlaskConical,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import type { OlympiadItem } from "@/types";
import { SUBJECT_LIST } from "@/data/subjects";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SAMPLE_RESEARCH } from "@/data/research";
import { SAMPLE_EVENTS } from "@/data/events";
import { LEADERSHIP_POSITIONS } from "@/data/leadership";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";

const PillarScene3D = dynamic(
  () =>
    import("@/components/three/PillarScene3D").then((mod) => mod.PillarScene3D),
  { ssr: false }
);

export function HomeSections() {
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(null);

  return (
    <div className="divide-y divide-nova-navy/8 dark:divide-white/8">
      {/* 1. Four Academic Pillars with Live 3D Scientific Visualizations */}
      <section id="pillars" className="scroll-mt-20 py-16 sm:py-24">
        <div className="nova-container space-y-12">
          <SectionHeader
            eyebrow="Academic Pillars"
            title="Four Disciplines of Scientific Mastery"
            description="Every department combines structured Grades 5–11 curricula, olympiad training, and applied discovery."
            action={
              <Button href="/departments" variant="outline" size="sm">
                All Departments
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SUBJECT_LIST.map((subject) => (
              <StaggerItem key={subject.slug}>
                <Link
                  href={`/subjects/${subject.slug}`}
                  className="group nova-card nova-card-hover h-full overflow-hidden flex flex-col justify-between nova-focus-ring"
                >
                  <div>
                    <div className="relative h-44 w-full bg-nova-navy-deep border-b border-white/10 overflow-hidden">
                      <PillarScene3D slug={subject.slug} compact />
                      <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-nova-navy/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-nova-gold backdrop-blur-sm">
                        {subject.shortTitle}
                      </span>
                    </div>

                    <div className="p-5">
                      <h3 className="font-serif text-2xl font-bold text-nova-navy dark:text-nova-white group-hover:text-nova-blue dark:group-hover:text-nova-gold transition-colors">
                        {subject.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                        {subject.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex items-center gap-1.5 text-xs font-semibold text-nova-blue dark:text-nova-gold">
                    <span>Explore Department</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 2. Institutional Clarity — How NOVA Works */}
      <section className="py-16 sm:py-20 bg-white/60 dark:bg-nova-dark-surface/40">
        <div className="nova-container space-y-10">
          <SectionHeader
            eyebrow="Institutional Model"
            title="Built Like a Modern Science Institution"
            description="Clear pathways for students to learn, investigate real questions, compete fairly, and build lasting innovations."
            action={
              <Button href="/about" variant="outline" size="sm">
                About NOVA
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Compass className="h-5 w-5" />,
                step: "01",
                title: "What NOVA Is",
                text: "A student-driven, faculty-advised academic society advancing STEM, English, and olympiad excellence.",
              },
              {
                icon: <Trophy className="h-5 w-5" />,
                step: "02",
                title: "Olympiad Pathways",
                text: "Tiered competitions for Grades 5–6, 7–8, and 9–11 with transparent rules, rubrics, and certificates.",
              },
              {
                icon: <FlaskConical className="h-5 w-5" />,
                step: "03",
                title: "Research & Innovation",
                text: "Faculty-mentored papers, computational simulations, software engineering, and seasonal hackathons.",
              },
              {
                icon: <ShieldCheck className="h-5 w-5" />,
                step: "04",
                title: "Open Participation",
                text: "Anyone can join events and olympiads; students can also apply for official NOVA society membership.",
              },
            ].map((item) => (
              <div key={item.step} className="nova-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold">
                    {item.icon}
                  </div>
                  <span className="font-mono text-xs text-nova-navy/40 dark:text-white/40">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                  {item.title}
                </h3>
                <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Olympiads */}
      <section className="py-16 sm:py-20">
        <div className="nova-container space-y-8">
          <SectionHeader
            eyebrow="Compete"
            title="Academic Olympiads"
            description="Structured across four subjects and three grade tiers. Official dates and results are published only when verified."
            action={
              <Button href="/olympiads" variant="primary" size="sm">
                All Olympiads
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <SampleNotice />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SAMPLE_OLYMPIADS.slice(0, 3).map((olympiad) => (
              <OlympiadCard
                key={olympiad.id}
                olympiad={olympiad}
                onSelect={setActiveOlympiad}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Research & Innovation + Upcoming Events */}
      <section className="py-16 sm:py-20 bg-white/60 dark:bg-nova-dark-surface/40">
        <div className="nova-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Research */}
          <FadeIn className="lg:col-span-7 nova-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  Investigate &amp; Create
                </span>
                <Badge variant="sample">Sample Catalog</Badge>
              </div>
              <h2 className="font-serif text-3xl font-bold text-nova-navy dark:text-nova-white">
                Research &amp; Innovation
              </h2>
              <p className="text-sm sm:text-base text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                Student-led scientific papers, computational physics simulators,
                AI prototypes, and symposium presentations guided by faculty mentors.
              </p>

              <div className="space-y-3 pt-2">
                {SAMPLE_RESEARCH.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-nova-navy/8 dark:border-white/10 bg-nova-white/70 dark:bg-nova-navy-deep/55 p-4"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-medium text-nova-blue dark:text-nova-gold">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{item.field}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-nova-navy dark:text-nova-white">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Button href="/research" variant="primary" size="md">
                Explore Research &amp; Innovation
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </FadeIn>

          {/* Events */}
          <FadeIn delay={0.08} className="lg:col-span-5 nova-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  Calendar
                </span>
                <Badge variant="sample">Sample Schedule</Badge>
              </div>
              <h2 className="font-serif text-3xl font-bold text-nova-navy dark:text-nova-white">
                Upcoming Events
              </h2>

              <div className="space-y-3 pt-1">
                {SAMPLE_EVENTS.slice(0, 3).map((evt) => (
                  <div
                    key={evt.id}
                    className="rounded-xl border border-nova-navy/8 dark:border-white/10 bg-nova-white/70 dark:bg-nova-navy-deep/55 p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-nova-blue dark:text-nova-gold">
                      <span>{evt.category}</span>
                      <span>{evt.monthTag}</span>
                    </div>
                    <p className="text-sm font-semibold text-nova-navy dark:text-nova-white">
                      {evt.title}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-nova-navy/60 dark:text-nova-white/60">
                      <Calendar className="h-3.5 w-3.5 text-nova-gold" />
                      {evt.dateLabel}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Button href="/events" variant="outline" size="md">
                Full Events Calendar
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 5. Leadership & Membership CTA */}
      <section className="py-16 sm:py-24 nova-spatial-bg text-nova-white">
        <div className="nova-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-nova-gold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Governance &amp; Community</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Transparent Leadership. Open Opportunity.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-nova-white/75">
                NOVA is organized into dedicated executive, academic, olympiad,
                research, and technology divisions advised by senior faculty.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="/leadership" variant="gold" size="md">
                  <Users className="h-4 w-4" />
                  View Leadership
                </Button>
                <Button
                  href="/membership"
                  variant="outline"
                  size="md"
                  className="!border-white/25 !text-white hover:!bg-white/10"
                >
                  Apply for Membership
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {LEADERSHIP_POSITIONS.slice(0, 4).map((role) => (
                <div
                  key={role.id}
                  className="rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-5 space-y-1.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-wider text-nova-gold">
                    {role.division}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {role.roleTitle}
                  </h3>
                  <p className="text-xs text-nova-white/70 leading-relaxed">
                    {role.mandate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <OlympiadDetailModal
        olympiad={activeOlympiad}
        onClose={() => setActiveOlympiad(null)}
      />
    </div>
  );
}
