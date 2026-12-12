"use client";

import Link from "next/link";
import {
  Shield,
  Users,
  CheckCircle2,
  ArrowRight,
  UserCheck,
  Building2,
} from "lucide-react";
import { LEADERSHIP_POSITIONS } from "@/data/leadership";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";

export function LeadershipClient() {
  const executivePositions = LEADERSHIP_POSITIONS.slice(0, 2);
  const directorPositions = LEADERSHIP_POSITIONS.slice(2, 7);
  const advisoryPosition = LEADERSHIP_POSITIONS[7];

  return (
    <div>
      <PageHero
        eyebrow="Governance & Structure"
        title="NOVA Leadership"
        description="The official institutional hierarchy governing academic rigor, fair olympiad administration, research mentorship, and technology across NOVA Science & Olympiad Society."
        badgeText="8 Official Divisions"
        actions={
          <>
            <Button href="/membership" variant="gold" size="md">
              Apply for Membership
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/about" variant="secondary" size="md">
              About NOVA
            </Button>
          </>
        }
      />

      {/* Transparency Policy Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-nova-gold/25 bg-nova-gold/10 p-5 text-sm text-nova-navy dark:text-nova-white/90 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-nova-gold" />
            <div>
              <p className="font-semibold text-nova-navy dark:text-nova-white">
                Official Profile Verification Policy
              </p>
              <p className="mt-0.5 text-nova-navy/75 dark:text-nova-white/70">
                To maintain institutional accuracy, personal names, photographs,
                and credentials are published here only after formal society
                approval. Administrators will manage live leadership profiles
                directly from the NOVA Admin Console.
              </p>
            </div>
          </div>
          <Badge variant="gold" className="shrink-0 self-start sm:self-center">
            Editable Structure
          </Badge>
        </div>
      </section>

      {/* Executive Leadership */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tier 01"
          title="Executive Council"
          description="Strategic governance, inter-school representation, and society-wide operational oversight."
        />

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2">
          {executivePositions.map((pos) => (
            <StaggerItem key={pos.id}>
              <article className="nova-glass-spatial group flex h-full flex-col justify-between rounded-2xl border border-nova-navy/10 bg-white p-7 transition-all duration-300 hover:border-nova-gold/40 dark:border-white/10 dark:bg-nova-navy-light/55">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div
                        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-nova-gold/30 bg-gradient-to-br from-nova-blue/25 to-nova-gold/15 text-nova-gold"
                        aria-hidden="true"
                      >
                        <UserCheck className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-nova-blue dark:text-nova-gold">
                          {pos.division}
                        </p>
                        <h3 className="mt-0.5 font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                          {pos.roleTitle}
                        </h3>
                      </div>
                    </div>
                    <Badge variant="gold">Executive</Badge>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                    {pos.mandate}
                  </p>

                  <div className="mt-5 border-t border-nova-navy/10 pt-4 dark:border-white/10">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/50 dark:text-nova-white/50">
                      Core Responsibilities
                    </p>
                    <ul className="mt-3 space-y-2">
                      {pos.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-nova-navy/80 dark:text-nova-white/80"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between rounded-xl border border-dashed border-nova-navy/15 bg-nova-navy/[0.03] px-4 py-3 text-xs dark:border-white/15 dark:bg-white/[0.03]">
                  <span className="font-medium text-nova-navy/70 dark:text-nova-white/65">
                    {pos.holderName ?? pos.statusLabel}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-nova-gold">
                    Verified Slot
                  </span>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Division Directors */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Tier 02"
          title="Division Directors"
          description="Five specialized directorates driving olympiads, academic preparation, scientific research, technology, and community outreach."
        />

        <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {directorPositions.map((pos) => (
            <StaggerItem key={pos.id}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-nova-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-nova-blue/40 dark:border-white/10 dark:bg-nova-navy-light/45 dark:hover:border-nova-gold/35">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-nova-blue dark:text-nova-gold">
                      {pos.division}
                    </span>
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-nova-blue/10 text-nova-blue dark:bg-nova-blue/25 dark:text-nova-white"
                      aria-hidden="true"
                    >
                      <Building2 className="h-4 w-4" />
                    </div>
                  </div>

                  <h3 className="mt-3 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                    {pos.roleTitle}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-nova-navy/70 dark:text-nova-white/70">
                    {pos.mandate}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-nova-navy/10 pt-4 dark:border-white/10">
                    {pos.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-nova-navy/75 dark:text-nova-white/75"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-nova-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-xl border border-dashed border-nova-navy/15 bg-nova-navy/[0.025] px-3.5 py-2.5 text-xs text-nova-navy/65 dark:border-white/15 dark:bg-white/[0.03] dark:text-nova-white/60">
                  {pos.holderName ?? pos.statusLabel}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Teacher Advisory Board */}
      {advisoryPosition && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-3xl border border-nova-gold/25 bg-gradient-to-br from-nova-navy via-nova-navy-light to-nova-navy-deep p-8 text-nova-white shadow-spatial-glow sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-full border border-nova-gold/30 bg-nova-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-nova-gold">
                    <Users className="h-3.5 w-3.5" />
                    {advisoryPosition.division}
                  </div>
                  <h2 className="mt-4 font-serif text-3xl font-bold text-nova-white">
                    {advisoryPosition.roleTitle}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-nova-white/75 sm:text-base">
                    {advisoryPosition.mandate}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-nova-gold px-5 py-2.5 text-sm font-semibold text-nova-navy transition hover:bg-nova-gold-light"
                    >
                      Faculty & Mentor Inquiry
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/departments"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-nova-white transition hover:bg-white/10"
                    >
                      Explore Departments
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nova-gold">
                      Advisory Mandate
                    </p>
                    <ul className="mt-4 space-y-3">
                      {advisoryPosition.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-nova-white/85"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 border-t border-white/10 pt-4 text-xs text-nova-white/60">
                      Status: {advisoryPosition.statusLabel}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </section>
      )}
    </div>
  );
}
