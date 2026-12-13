"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  GraduationCap,
  Sparkles,
  Users,
} from "lucide-react";
import type { GradeCategory, OlympiadItem, SubjectSlug } from "@/types";
import { SUBJECT_LIST } from "@/data/subjects";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SAMPLE_RESEARCH } from "@/data/research";
import { SAMPLE_EVENTS } from "@/data/events";
import { LEADERSHIP_POSITIONS } from "@/data/leadership";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";

const BENTO_STYLES: Record<
  SubjectSlug,
  {
    cardBg: string;
    tagBg: string;
    linkColor: string;
  }
> = {
  mathematics: {
    cardBg:
      "bg-[#EFF4FF] border-blue-200/70 hover:border-blue-400/70 dark:bg-blue-950/35 dark:border-blue-400/20",
    tagBg:
      "bg-white/90 text-blue-700 border-blue-200/70 dark:bg-blue-900/50 dark:text-blue-200 dark:border-blue-400/25",
    linkColor: "text-blue-700 dark:text-blue-300",
  },
  physics: {
    cardBg:
      "bg-[#FEF8EC] border-amber-200/80 hover:border-amber-400/80 dark:bg-amber-950/30 dark:border-amber-400/20",
    tagBg:
      "bg-white/90 text-amber-800 border-amber-200/80 dark:bg-amber-900/50 dark:text-amber-200 dark:border-amber-400/25",
    linkColor: "text-amber-700 dark:text-amber-300",
  },
  english: {
    cardBg:
      "bg-[#F6F0FF] border-purple-200/80 hover:border-purple-400/75 dark:bg-purple-950/30 dark:border-purple-400/20",
    tagBg:
      "bg-white/90 text-purple-700 border-purple-200/80 dark:bg-purple-900/50 dark:text-purple-200 dark:border-purple-400/25",
    linkColor: "text-purple-700 dark:text-purple-300",
  },
  programming: {
    cardBg:
      "bg-[#ECFDF5] border-emerald-200/80 hover:border-emerald-400/75 dark:bg-emerald-950/30 dark:border-emerald-400/20",
    tagBg:
      "bg-white/90 text-emerald-700 border-emerald-200/80 dark:bg-emerald-900/50 dark:text-emerald-200 dark:border-emerald-400/25",
    linkColor: "text-emerald-700 dark:text-emerald-300",
  },
};

const GRADE_TIERS: { value: GradeCategory; label: string; tag: string }[] = [
  { value: "5–6", label: "Grades 5–6", tag: "Foundation" },
  { value: "7–8", label: "Grades 7–8", tag: "Intermediate" },
  { value: "9–11", label: "Grades 9–11", tag: "Advanced Olympiad" },
];

export function HomeSections() {
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(
    null
  );
  const [selectedTier, setSelectedTier] = useState<GradeCategory>("9–11");

  return (
    <div className="space-y-4">
      {/* 1. Pastel Bento-Grid: Four Academic Pillars + Interactive Grade Track Finder */}
      <section id="pillars" className="scroll-mt-20 py-14 sm:py-18">
        <div className="nova-container space-y-10">
          <SectionHeader
            eyebrow="Academic Pillars"
            title="Four Disciplines of Scientific Mastery"
            description="Bright, structured Grades 5–11 curricula combining olympiad training, academic English, and applied innovation."
            action={
              <Button href="/departments" variant="outline" size="sm">
                All Departments
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          {/* 4 Vibrant Pastel Bento Cards with Glossy 3D Subject Stickers */}
          <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SUBJECT_LIST.map((subject) => {
              const theme = BENTO_STYLES[subject.slug];
              return (
                <StaggerItem key={subject.slug}>
                  <Link
                    href={`/subjects/${subject.slug}`}
                    className={`group flex h-full flex-col justify-between rounded-3xl border p-6 shadow-academic transition-all duration-300 hover:-translate-y-1 hover:shadow-academic-lg nova-focus-ring ${theme.cardBg}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <SubjectSticker subject={subject.slug} size="lg" />
                        <span
                          className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${theme.tagBg}`}
                        >
                          {subject.shortTitle}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-nova-navy dark:text-white">
                        {subject.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-nova-navy/72 dark:text-white/72">
                        {subject.shortDescription}
                      </p>
                    </div>

                    <div
                      className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold ${theme.linkColor}`}
                    >
                      <span>Explore Track</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Interactive Grade-Tier Curriculum Previewer */}
          <FadeIn className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]/90 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  <GraduationCap className="h-4 w-4" />
                  Interactive Track Finder
                </span>
                <h3 className="mt-1 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  Choose Your Grade to Preview Your NOVA Curriculum
                </h3>
              </div>

              <div className="inline-flex flex-wrap gap-1.5 rounded-full border border-nova-navy/10 bg-[#F5F6FA] p-1 dark:border-white/12 dark:bg-white/5">
                {GRADE_TIERS.map((tier) => {
                  const active = selectedTier === tier.value;
                  return (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => setSelectedTier(tier.value)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        active
                          ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                          : "text-nova-navy/70 hover:text-nova-navy dark:text-white/70 dark:hover:text-white"
                      }`}
                    >
                      {tier.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SUBJECT_LIST.map((subject) => {
                const track =
                  subject.tracks.find((t) => t.grade === selectedTier) ||
                  subject.tracks[0];
                return (
                  <Link
                    key={subject.slug}
                    href={`/subjects/${subject.slug}#tracks`}
                    className="group rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 transition hover:border-nova-blue/35 hover:bg-white dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-nova-gold/40"
                  >
                    <div className="flex items-center gap-2.5">
                      <SubjectSticker subject={subject.slug} size="sm" />
                      <div>
                        <p className="text-xs font-extrabold text-nova-navy dark:text-white">
                          {subject.name}
                        </p>
                        <p className="font-mono text-[10px] text-nova-blue dark:text-nova-gold">
                          Grades {track.grade}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-xs font-bold text-nova-navy dark:text-white">
                      {track.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-nova-navy/65 dark:text-white/65">
                      {track.topics.slice(0, 3).join(" • ")}
                    </p>
                  </Link>
                );
              })}
            </div>
          </FadeIn>

          {/* Horizontal 3-Step Olympiad Journey Bento Strip (01 -> 02 -> 03) */}
          <FadeIn className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]/90 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-sm space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  <SubjectSticker subject="olympiad" size="sm" />
                  <span>Student Journey</span>
                </div>
                <h3 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  From Classroom Curiosity to Olympiad Mastery
                </h3>
              </div>

              <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    step: "01",
                    title: "Choose Track",
                    text: "Pick Math, Physics, English, or Programming tailored to Grades 5–11.",
                  },
                  {
                    step: "02",
                    title: "Compete",
                    text: "Join tiered olympiads, mock rounds, and weekly problem-solving labs.",
                  },
                  {
                    step: "03",
                    title: "Achieve",
                    text: "Publish research, earn verified certificates, and mentor younger peers.",
                  },
                ].map((item) => (
                  <div
                    key={item.step}
                    className="rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-nova-blue text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy">
                      {item.step}
                    </span>
                    <h4 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-nova-navy/70 dark:text-white/70">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. Featured Olympiads */}
      <section className="py-14 sm:py-16">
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

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

      {/* 3. Research & Innovation + Upcoming Events Bento Split */}
      <section className="py-14 sm:py-16">
        <div className="nova-container grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Research Bento Card */}
          <FadeIn className="lg:col-span-7 flex flex-col justify-between space-y-6 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]/90 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  Investigate &amp; Create
                </span>
                <Badge variant="sample">Sample Catalog</Badge>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-nova-navy dark:text-white">
                Research &amp; Innovation
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-nova-navy/70 dark:text-white/70">
                Student-led scientific papers, computational physics simulators,
                AI prototypes, and symposium presentations guided by faculty
                mentors.
              </p>

              <div className="space-y-3 pt-1">
                {SAMPLE_RESEARCH.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-nova-blue dark:text-nova-gold">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span>{item.field}</span>
                    </div>
                    <p className="mt-1 text-sm font-bold text-nova-navy dark:text-white">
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

          {/* Events Bento Card */}
          <FadeIn
            delay={0.08}
            className="lg:col-span-5 flex flex-col justify-between space-y-6 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]/90 sm:p-8"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-nova-blue dark:text-nova-gold">
                  Calendar
                </span>
                <Badge variant="sample">Sample Schedule</Badge>
              </div>
              <h2 className="font-display text-3xl font-extrabold text-nova-navy dark:text-white">
                Upcoming Events
              </h2>

              <div className="space-y-3 pt-1">
                {SAMPLE_EVENTS.slice(0, 3).map((evt) => (
                  <div
                    key={evt.id}
                    className="space-y-1.5 rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] font-semibold text-nova-blue dark:text-nova-gold">
                      <span>{evt.category}</span>
                      <span>{evt.monthTag}</span>
                    </div>
                    <p className="text-sm font-bold text-nova-navy dark:text-white">
                      {evt.title}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-nova-navy/60 dark:text-white/60">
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

      {/* 4. Leadership & Membership CTA Bento Banner */}
      <section className="py-12 pb-16 sm:py-16 sm:pb-20">
        <div className="nova-container">
          <div className="overflow-hidden rounded-3xl bg-[#101B32] p-7 text-white shadow-academic-lg sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-nova-gold/30 bg-nova-gold/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-gold">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Governance &amp; Community</span>
                </div>
                <h2 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  Transparent Leadership. Open Opportunity.
                </h2>
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  NOVA is organized into dedicated executive, academic,
                  olympiad, research, and technology divisions advised by senior
                  faculty.
                </p>
                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-nova-gold px-5 py-3 text-sm font-bold text-nova-navy shadow-gold-glow transition-all hover:bg-nova-gold-soft"
                  >
                    <span>Open Student Portal</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/leadership"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <Users className="h-4 w-4 text-nova-gold" />
                    <span>View Leadership</span>
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {LEADERSHIP_POSITIONS.slice(0, 4).map((role) => (
                  <div
                    key={role.id}
                    className="space-y-1.5 rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-md"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-wider text-nova-gold">
                      {role.division}
                    </p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {role.roleTitle}
                    </h3>
                    <p className="text-xs leading-relaxed text-white/70">
                      {role.mandate}
                    </p>
                  </div>
                ))}
              </div>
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
