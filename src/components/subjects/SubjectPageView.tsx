"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
} from "lucide-react";
import type { OlympiadItem, SubjectDetail } from "@/types";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SUBJECT_LIST } from "@/data/subjects";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { SubjectArt } from "./SubjectArt";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";

export function SubjectPageView({ subject }: { subject: SubjectDetail }) {
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(null);

  const subjectOlympiads = SAMPLE_OLYMPIADS.filter(
    (item) => item.subjectSlug === subject.slug
  );

  const otherSubjects = SUBJECT_LIST.filter((item) => item.slug !== subject.slug);

  return (
    <div className="pb-16">
      {/* Subject Hero */}
      <section className="relative overflow-hidden bg-nova-navy text-nova-white">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${subject.accentGradient} opacity-80`}
        />
        <div className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-40" />

        <div className="nova-container relative py-14 sm:py-20">
          <Link
            href="/olympiads"
            className="inline-flex items-center gap-2 text-xs font-medium text-nova-gold-soft hover:text-nova-gold transition-colors mb-6"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Olimpiadalar bo‘limiga qaytish
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <Badge variant="gold">{subject.badgeText}</Badge>
              <h1 className="font-serif text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {subject.name}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-nova-gold-soft">
                {subject.tagline}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-nova-white/80 max-w-2xl">
                {subject.overview}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button href="#tracks" variant="gold" size="md">
                  Sinf toifalari dasturi
                </Button>
                <Button href="#subject-olympiads" variant="outline" size="md" className="!text-white !border-white/25 hover:!bg-white/10">
                  Namuna olimpiadalar
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-nova-navy-deep/55 backdrop-blur-md p-6 shadow-academic-lg">
                <div className="aspect-[16/11] w-full">
                  <SubjectArt slug={subject.slug} />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-nova-white/70">
                  <span className="font-mono uppercase tracking-wider text-nova-gold">
                    {subject.englishName}
                  </span>
                  <span>5–6 • 7–8 • 9–11 sinflar</span>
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
            eyebrow="Sinf toifalari"
            title={`${subject.name} bo‘yicha bosqichli tayyorgarlik`}
            description="Har bir sinf guruhi uchun nazariy chuqurlik va olimpiada mezonlariga mos o‘quv yo‘nalishi belgilangan."
          />

          <StaggerGrid className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {subject.tracks.map((track) => (
              <StaggerItem key={track.grade}>
                <div className="nova-card h-full p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <Badge variant="gold">{track.grade}-sinflar</Badge>
                      <GraduationCap className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                      {track.focus}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-nova-navy/8 dark:border-white/10 pt-4">
                      {track.topics.map((topic) => (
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
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Methodology */}
        <FadeIn className="space-y-8">
          <SectionHeader
            eyebrow="Akademik metodika"
            title="O‘qitish va tahlil yondashuvi"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {subject.methodology.map((item, idx) => (
              <div key={item.title} className="nova-card p-6 space-y-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 dark:bg-nova-gold/15 font-mono text-sm font-bold text-nova-blue dark:text-nova-gold">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Subject Olympiads */}
        <section id="subject-olympiads" className="scroll-mt-24 space-y-6">
          <SectionHeader
            eyebrow="Olimpiada formatlari"
            title={`${subject.name} bo‘yicha namunaviy olimpiadalar`}
            action={
              <Button href="/olympiads" variant="outline" size="sm">
                Barcha olimpiadalar
              </Button>
            }
          />
          <SampleNotice />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            eyebrow="O‘quv bazasi"
            title="Tavsiya etiladigan resurslar tuzilmasi"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {subject.resources.map((res) => (
              <div key={res.title} className="nova-card p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="blue">{res.type}</Badge>
                  <Badge variant="neutral">
                    {res.level === "Barcha sinflar" ? res.level : `${res.level}-sinf`}
                  </Badge>
                </div>
                <h3 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white flex items-start gap-2">
                  <BookOpen className="h-4 w-4 shrink-0 mt-1 text-nova-gold-deep dark:text-nova-gold" />
                  <span>{res.title}</span>
                </h3>
                <p className="text-xs sm:text-sm text-nova-navy/65 dark:text-nova-white/65 leading-relaxed">
                  {res.note}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Other Subjects */}
        <section className="border-t border-nova-navy/10 dark:border-white/10 pt-10 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
            <Compass className="h-4 w-4" />
            <span>Boshqa fan yo‘nalishlari</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherSubjects.map((other) => (
              <Link
                key={other.slug}
                href={`/subjects/${other.slug}`}
                className="nova-card nova-card-hover p-4 flex items-center justify-between gap-3 nova-focus-ring"
              >
                <div>
                  <div className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                    {other.name}
                  </div>
                  <div className="text-xs text-nova-navy/65 dark:text-nova-white/65">
                    {other.englishName}
                  </div>
                </div>
                <Layers className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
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
