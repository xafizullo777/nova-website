"use client";

import {
  Compass,
  Telescope,
  Award,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Shield,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

const FOUR_PILLARS = [
  {
    code: "01",
    title: "LEARN",
    description:
      "Master deep conceptual foundations in Mathematics, Physics, English, and Programming through structured grade-tiered curricula.",
  },
  {
    code: "02",
    title: "INVESTIGATE",
    description:
      "Cultivate scientific curiosity through hypothesis testing, analytical papers, and faculty-mentored research projects.",
  },
  {
    code: "03",
    title: "COMPETE",
    description:
      "Challenge yourself in transparent, rigorous academic olympiads designed for Grades 5–6, 7–8, and 9–11.",
  },
  {
    code: "04",
    title: "CREATE",
    description:
      "Translate knowledge into software, computational models, AI tools, and engineering innovations that solve real problems.",
  },
];

const CORE_VALUES = [
  "Academic integrity and fair, transparent olympiad assessment",
  "Open access to learning pathways regardless of starting level",
  "Evidence-based scientific thinking and clear technical communication",
  "Collaborative mentorship connecting younger students, senior peers, and teachers",
];

export function AboutClient() {
  return (
    <div>
      <PageHero
        eyebrow="Institutional Identity"
        title="About NOVA"
        description="NOVA Science & Olympiad Society is a school-wide academic institution dedicated to cultivating scientific curiosity, olympiad excellence, and student-led technological innovation."
        badgeText="LEARN. INVESTIGATE. COMPETE. CREATE."
        actions={
          <>
            <Button href="/leadership" variant="gold" size="md">
              Meet Leadership
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/departments" variant="secondary" size="md">
              Explore Departments
            </Button>
          </>
        }
      />

      {/* Mission & Vision */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <div className="h-full rounded-3xl border border-nova-navy/10 bg-white p-8 dark:border-white/10 dark:bg-nova-navy-light/50">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-blue/15 text-nova-blue dark:text-nova-gold">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75 sm:text-base">
                To build an ambitious, disciplined academic community where
                school students develop deep mastery in Mathematics, Physics,
                English, and Programming, compete with honor in olympiads, and
                pursue meaningful scientific research.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="h-full rounded-3xl border border-nova-gold/30 bg-gradient-to-br from-nova-navy via-nova-navy-light to-nova-navy-deep p-8 text-nova-white shadow-spatial-glow">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-gold/20 text-nova-gold">
                <Telescope className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-serif text-2xl font-bold text-nova-white">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-nova-white/75 sm:text-base">
                To operate with the intellectual rigor and futuristic clarity of
                an international science institution—empowering students from
                Grades 5 to 11 to investigate complex ideas and create
                tomorrow&apos;s breakthroughs.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Four Founding Principles */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Guiding Ethos"
          title="LEARN. INVESTIGATE. COMPETE. CREATE."
          description="Every NOVA department, olympiad, and research track is anchored in four sequential principles of intellectual growth."
        />

        <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FOUR_PILLARS.map((pillar) => (
            <StaggerItem key={pillar.code}>
              <div className="flex h-full flex-col rounded-2xl border border-nova-navy/10 bg-white p-6 dark:border-white/10 dark:bg-nova-navy-light/45">
                <span className="font-mono text-xs font-bold tracking-widest text-nova-gold">
                  {pillar.code}
                </span>
                <h3 className="mt-3 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                  {pillar.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Standards & Values */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 dark:border-white/10 dark:bg-nova-navy-light/50 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-nova-gold/30 bg-nova-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-nova-gold">
                  <Shield className="h-3.5 w-3.5" />
                  Academic Standards
                </div>
                <h2 className="mt-4 font-serif text-3xl font-bold text-nova-navy dark:text-nova-white">
                  Built on Clarity &amp; Merit
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                  NOVA distinguishes clearly between sample placeholders and
                  verified institutional records—ensuring students, parents, and
                  educators can trust every published schedule, rule, and
                  result.
                </p>
              </div>

              <div className="lg:col-span-7">
                <ul className="space-y-3.5">
                  {CORE_VALUES.map((value) => (
                    <li
                      key={value}
                      className="flex items-start gap-3 rounded-2xl border border-nova-navy/10 bg-nova-navy/[0.02] p-4 text-sm text-nova-navy/85 dark:border-white/10 dark:bg-white/[0.03] dark:text-nova-white/85"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-nova-gold" />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="/membership" variant="gold" size="md">
                    <Award className="h-4 w-4" />
                    Join the Society
                  </Button>
                  <Button href="/contact" variant="secondary" size="md">
                    <Sparkles className="h-4 w-4" />
                    Contact Administration
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
