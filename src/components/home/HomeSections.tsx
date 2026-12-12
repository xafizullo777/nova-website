"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calendar,
  Code2,
  Cpu,
  FlaskConical,
  Languages,
  Sigma,
  Users,
  Sparkles,
} from "lucide-react";
import type { OlympiadItem, SubjectSlug } from "@/types";
import { SUBJECT_LIST } from "@/data/subjects";
import { SAMPLE_OLYMPIADS } from "@/data/olympiads";
import { SAMPLE_RESEARCH } from "@/data/research";
import { SAMPLE_TECH_PROJECTS } from "@/data/technology";
import { SAMPLE_ACADEMIC_PROGRAMS } from "@/data/academics";
import { SAMPLE_EVENTS } from "@/data/events";
import { TEAM_DEPARTMENTS } from "@/data/team";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { OlympiadCard } from "@/components/olympiads/OlympiadCard";
import { OlympiadDetailModal } from "@/components/olympiads/OlympiadDetailModal";

const SUBJECT_ICONS: Record<SubjectSlug, React.ReactNode> = {
  mathematics: <Sigma className="h-6 w-6" />,
  physics: <Atom className="h-6 w-6" />,
  english: <Languages className="h-6 w-6" />,
  programming: <Code2 className="h-6 w-6" />,
};

export function HomeSections() {
  const [activeOlympiad, setActiveOlympiad] = useState<OlympiadItem | null>(null);

  return (
    <div className="divide-y divide-nova-navy/8 dark:divide-white/8">
      {/* 1. Four Subjects Section */}
      <section className="py-16 sm:py-20">
        <div className="nova-container space-y-10">
          <SectionHeader
            eyebrow="Asosiy yo‘nalishlar"
            title="To‘rtta Akademik Fan"
            description="Har bir fan uchun alohida dastur, sinf toifalari (5–6, 7–8, 9–11) va chuqurlashtirilgan olimpiada metodikasi."
            action={
              <Button href="/olympiads" variant="outline" size="sm">
                Olimpiadalar jadvali
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUBJECT_LIST.map((subject) => (
              <StaggerItem key={subject.slug}>
                <Link
                  href={`/subjects/${subject.slug}`}
                  className="group nova-card nova-card-hover h-full p-6 flex flex-col justify-between nova-focus-ring"
                >
                  <div>
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold dark:bg-nova-gold/15 dark:text-nova-gold group-hover:scale-105 transition-transform">
                      {SUBJECT_ICONS[subject.slug]}
                    </div>
                    <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-nova-blue dark:text-nova-gold-soft">
                      {subject.englishName}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                      {subject.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                      {subject.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-nova-blue dark:text-nova-gold">
                    <span>Fan sahifasiga o‘tish</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 2. Featured Olympiads Section */}
      <section className="py-16 sm:py-20 bg-white/60 dark:bg-nova-dark-surface/35">
        <div className="nova-container space-y-8">
          <SectionHeader
            eyebrow="Olimpiadalar"
            title="Olimpiada Tizimi va Namuna Formatlar"
            description="5–6, 7–8 va 9–11-sinf o‘quvchilari uchun halol, shaffof va xalqaro mezonlarga yaqin olimpiada tuzilmasi."
            action={
              <Button href="/olympiads" variant="primary" size="sm">
                Barcha olimpiadalar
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

      {/* 3. Research & Innovation Split Section */}
      <section className="py-16 sm:py-20">
        <div className="nova-container space-y-10">
          <SectionHeader
            eyebrow="Izlanish va Innovatsiya"
            title="Ilmiy Tadqiqotlar va Texnologiya"
            description="NOVA o‘quvchilarni faqat olimpiada masalalarini yechish emas, balki ilmiy maqola yozish, dasturiy vosita va AI loyihalar yaratishga yo‘naltiradi."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Research Card */}
            <FadeIn className="nova-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold">
                    <FlaskConical className="h-6 w-6" />
                  </div>
                  <Badge variant="sample">Namuna loyihalar</Badge>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-nova-navy dark:text-nova-white">
                  Ilmiy Tadqiqotlar
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                  Ilmiy loyihalar, tadqiqot maqolalari, rahbar ustozlar bilan
                  ishlash madaniyati va ochiq akademik taqdimotlar maydoni.
                </p>

                <div className="space-y-2.5 pt-2">
                  {SAMPLE_RESEARCH.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-nova-navy/8 dark:border-white/10 bg-nova-white/70 dark:bg-nova-navy-deep/50 p-3.5"
                    >
                      <div className="flex items-center gap-2 text-[11px] font-medium text-nova-blue dark:text-nova-gold">
                        <span>{item.category}</span>
                        <span>•</span>
                        <span>{item.field}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-nova-navy dark:text-nova-white">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Button href="/research" variant="primary" size="md">
                  Tadqiqotlar bo‘limi
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </FadeIn>

            {/* Technology Card */}
            <FadeIn delay={0.08} className="nova-card p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold dark:bg-nova-blue/25 dark:text-blue-200">
                    <Cpu className="h-6 w-6" />
                  </div>
                  <Badge variant="blue">Dasturlash • AI • Hackathon</Badge>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-nova-navy dark:text-nova-white">
                  Texnologiya va Innovatsiya
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                  Dasturlash loyihalari, sun&apos;iy intellekt prototiplari,
                  hackathonlar hamda fizika va dasturlash kesimidagi ilmiy
                  simulyatorlar.
                </p>

                <div className="space-y-2.5 pt-2">
                  {SAMPLE_TECH_PROJECTS.slice(0, 2).map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-nova-navy/8 dark:border-white/10 bg-nova-white/70 dark:bg-nova-navy-deep/50 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-nova-blue dark:text-nova-gold">
                        <span>{proj.category}</span>
                        <span className="font-mono">{proj.stack.slice(0, 2).join(" / ")}</span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-nova-navy dark:text-nova-white">
                        {proj.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Button href="/technology" variant="outline" size="md">
                  Texnologiya bo‘limi
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. Academic Opportunities Section */}
      <section className="py-16 sm:py-20 bg-white/60 dark:bg-nova-dark-surface/35">
        <div className="nova-container space-y-10">
          <SectionHeader
            eyebrow="Akademik ta'lim"
            title="Uzluksiz Akademik Imkoniyatlar"
            description="Qo‘shimcha darslar, ilmiy seminarlar, master-klasslar, saralangan kitoblar va mantiqiy fikrlash mashg‘ulotlari."
            action={
              <Button href="/academics" variant="outline" size="sm">
                Barcha dasturlar
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SAMPLE_ACADEMIC_PROGRAMS.slice(0, 3).map((prog) => (
              <StaggerItem key={prog.id}>
                <div className="nova-card h-full p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Badge variant="gold">{prog.category}</Badge>
                      <BookOpen className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                      {prog.title}
                    </h3>
                    <p className="mt-2 text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                      {prog.summary}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-nova-navy/8 dark:border-white/10 text-xs text-nova-navy/60 dark:text-nova-white/60">
                    {prog.scheduleFormat}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Upcoming Events Section */}
      <section className="py-16 sm:py-20">
        <div className="nova-container space-y-8">
          <SectionHeader
            eyebrow="Tadbirlar taqvimi"
            title="Yaqinlashayotgan Tadbirlar va Hamkorlik"
            description="NOVA ichki tadbirlari, maktablararo akademik uchrashuvlar va xalqaro tanlovlar bo‘yicha ma'lumot sessiyalari."
            action={
              <Button href="/events" variant="primary" size="sm">
                To‘liq taqvim
                <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            }
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {SAMPLE_EVENTS.slice(0, 3).map((evt) => (
              <article
                key={evt.id}
                className="nova-card nova-card-hover p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="blue">{evt.category}</Badge>
                    <Badge variant="sample">Namuna</Badge>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                    {evt.title}
                  </h3>
                  <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                    {evt.summary}
                  </p>
                </div>
                <div className="pt-3 border-t border-nova-navy/8 dark:border-white/10 flex items-center gap-2 text-xs text-nova-navy/65 dark:text-nova-white/65">
                  <Calendar className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                  <span>{evt.dateLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NOVA Team Overview */}
      <section className="py-16 sm:py-20 bg-nova-navy text-nova-white">
        <div className="nova-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-nova-gold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NOVA Jamoasi</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                Akademik Madaniyatni Birgalikda Qurayotgan Jamoa
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-nova-white/75">
                NOVA platformasi fan koordinatorlari, ilmiy mentorlar va texnologiya
                guruhining hamkorligida shakllantirilmoqda. Har bir bo‘lim aniq
                akademik mas&apos;uliyatga ega.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Button href="/team" variant="gold" size="md">
                  <Users className="h-4 w-4" />
                  Jamoa tuzilmasi
                </Button>
                <Button
                  href="/about"
                  variant="outline"
                  size="md"
                  className="!border-white/25 !text-white hover:!bg-white/10"
                >
                  Missiya va qadriyatlar
                </Button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TEAM_DEPARTMENTS.map((dept) => (
                <div
                  key={dept.id}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 space-y-2"
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider text-nova-gold">
                    {dept.statusLabel}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-white">
                    {dept.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-nova-white/70 leading-relaxed">
                    {dept.focus}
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
