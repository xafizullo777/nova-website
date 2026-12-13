"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
} from "lucide-react";
import type { OlympiadItem, SubjectDetail } from "@/types";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SUBJECT_LIST } from "@/data/subjects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";
import { SubjectArt } from "@/components/subjects/SubjectArt";

export function SubjectPageView({ subject }: { subject: SubjectDetail }) {
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(
    null
  );

  const subjectOlympiads = SAMPLE_OLYMPIADS.filter(
    (item) => item.subjectSlug === subject.slug
  );
  const otherSubjects = SUBJECT_LIST.filter(
    (item) => item.slug !== subject.slug
  );

  return (
    <div className="pb-16">
      {/* Airy Light-First Subject Hero */}
      <section className="relative overflow-hidden nova-airy-bg border-b border-nova-navy/[0.08] dark:border-white/10">
        <div className="nova-container relative py-10 sm:py-14">
          <Link
            href="/departments"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-nova-navy/10 bg-white/85 px-3 py-1.5 text-xs font-semibold text-nova-navy/75 shadow-sm transition-colors hover:border-nova-blue/40 hover:text-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white/80 dark:hover:text-nova-gold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Departments
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <SubjectSticker subject={subject.slug} size="lg" />
                <Badge variant="gold">{subject.badgeText}</Badge>
              </div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight text-nova-navy dark:text-white sm:text-5xl lg:text-6xl">
                {subject.name}
              </h1>
              <p className="text-lg font-semibold text-nova-blue dark:text-nova-gold sm:text-xl">
                {subject.tagline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-nova-navy/75 dark:text-white/75 sm:text-base">
                {subject.overview}
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="#tracks" variant="primary" size="md">
                  Grade Curricula
                </Button>
                <Button href="#subject-olympiads" variant="outline" size="md">
                  Olympiad Formats
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-nova-navy/10 bg-[#0F1B33] p-5 text-white shadow-academic-lg dark:border-white/15">
                <div className="h-60 w-full sm:h-68">
                  <SubjectArt slug={subject.slug} />
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/70">
                  <span className="font-mono uppercase tracking-wider text-nova-gold">
                    {subject.shortTitle}
                  </span>
                  <span>Grades 5–6 • 7–8 • 9–11</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="nova-container space-y-16 pt-14 sm:pt-16">
        {/* Grade Tracks */}
        <section id="tracks" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow="Grade Tiers"
            title={`${subject.name} Preparation Tracks`}
            description="Structured progression designed for Grades 5–6, 7–8, and 9–11."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {subject.tracks.map((track) => (
              <StaggerItem key={track.grade}>
                <div className="nova-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <Badge variant="gold">Grades {track.grade}</Badge>
                      <GraduationCap className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-nova-navy dark:text-white">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-nova-navy/70 dark:text-white/70 sm:text-sm">
                      {track.focus}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-nova-navy/[0.08] pt-4 dark:border-white/10">
                      {track.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-white/80"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Methodology */}
        <FadeIn className="space-y-8">
          <SectionHeader
            eyebrow="Methodology"
            title="Academic & Olympiad Pedagogy"
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {subject.methodology.map((item, idx) => (
              <div key={item.title} className="nova-card space-y-3 p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 font-mono text-sm font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                  0{idx + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-nova-navy dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-nova-navy/70 dark:text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Subject Olympiads */}
        <section id="subject-olympiads" className="scroll-mt-24 space-y-6">
          <SectionHeader
            eyebrow="Olympiads"
            title={`${subject.name} Sample Olympiad Formats`}
            action={
              <Button href="/olympiads" variant="outline" size="sm">
                All Olympiads
              </Button>
            }
          />
          <SampleNotice />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {subjectOlympiads.map((olympiad) => (
              <OlympiadCard
                key={olympiad.id}
                olympiad={olympiad}
                onSelect={setActiveOlympiad}
              />
            ))}
          </div>
        </section>

        {/* Resources */}
        <FadeIn className="space-y-6">
          <SectionHeader
            eyebrow="Curated Library"
            title="Recommended Resource Structure"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {subject.resources.map((res) => (
              <div key={res.title} className="nova-card space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="blue">{res.type}</Badge>
                  <Badge variant="neutral">
                    {res.level === "All Grades"
                      ? res.level
                      : `Grades ${res.level}`}
                  </Badge>
                </div>
                <h3 className="flex items-start gap-2 font-display text-lg font-bold text-nova-navy dark:text-white">
                  <BookOpen className="mt-1 h-4 w-4 shrink-0 text-nova-gold-deep dark:text-nova-gold" />
                  <span>{res.title}</span>
                </h3>
                <p className="text-xs leading-relaxed text-nova-navy/65 dark:text-white/65 sm:text-sm">
                  {res.note}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Other Departments with Glossy Stickers */}
        <section className="space-y-5 border-t border-nova-navy/10 pt-10 dark:border-white/10">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
            <Compass className="h-4 w-4" />
            <span>Other Academic Pillars</span>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherSubjects.map((other) => (
              <Link
                key={other.slug}
                href={`/subjects/${other.slug}`}
                className="nova-card nova-card-hover flex items-center gap-3.5 p-4 nova-focus-ring"
              >
                <SubjectSticker subject={other.slug} size="sm" />
                <div>
                  <div className="font-display text-lg font-bold text-nova-navy dark:text-white">
                    {other.name}
                  </div>
                  <div className="text-xs text-nova-navy/65 dark:text-white/65">
                    {other.shortTitle}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <OlympiadDetailModal
        olympiad={activeOlympiad}
        onClose={() => setActiveOlympiad(null)}
      />
    </div>
  );
}
