"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Trophy } from "lucide-react";
import { SubjectSticker } from "@/components/ui/SubjectSticker";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden nova-airy-bg border-b border-nova-navy/[0.08] dark:border-white/10">
      <div className="nova-container relative pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Typography & Actions */}
          <div className="z-10 space-y-5 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="inline-flex items-center gap-2 rounded-full border border-nova-blue/15 bg-white/90 px-3.5 py-1.5 shadow-sm dark:border-nova-gold/25 dark:bg-white/10"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-nova-navy dark:text-white">
                LIVE • NOVA Science &amp; Olympiad Society
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05 }}
              className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-nova-navy dark:text-white sm:text-5xl lg:text-[64px]"
            >
              Explore{" "}
              <span className="block text-nova-blue dark:text-nova-gold">
                Beyond Limits.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="max-w-xl text-base leading-relaxed text-nova-navy/75 dark:text-white/75 sm:text-lg"
            >
              An ambitious student community mastering Mathematics, Physics,
              English, and Programming through olympiads, scientific research,
              and hands-on innovation.
            </motion.p>

            {/* Primary Pill Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                href="/membership"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3.5 text-sm font-semibold text-white shadow-academic transition-all hover:-translate-y-0.5 hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft nova-focus-ring sm:text-base"
              >
                <span>Join NOVA</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/olympiads"
                className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-white px-6 py-3.5 text-sm font-semibold text-nova-navy shadow-sm transition-all hover:-translate-y-0.5 hover:border-nova-blue/40 hover:text-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white dark:hover:border-nova-gold/50 nova-focus-ring sm:text-base"
              >
                <Trophy className="h-4 w-4 text-nova-gold" />
                <span>View Olympiads</span>
              </Link>
            </motion.div>

            {/* Verified Institutional Trust Strip (Zero fabricated numbers) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-nova-navy/[0.08] pt-5 text-xs font-semibold text-nova-navy/70 dark:border-white/10 dark:text-white/70"
            >
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-nova-blue dark:bg-nova-gold" />
                Grades 5–11
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-nova-gold" />
                4 Academic Pillars
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Open Student Access
              </span>
            </motion.div>
          </div>

          {/* Right: Cinema-Grade 3D Crystal Prism + 4 Floating Glossy Subject Chips */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto flex max-w-[500px] items-center justify-center py-4 sm:py-6">
              {/* Soft Ambient Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-8 rounded-full bg-gradient-to-tr from-nova-blue/15 via-nova-gold/15 to-transparent blur-3xl dark:from-nova-blue/25 dark:via-nova-gold/15"
              />

              {/* Pre-rendered 3D Sapphire & Gold Crystal */}
              <div className="relative h-[270px] w-[270px] sm:h-[360px] sm:w-[360px] nova-float">
                <Image
                  src="/images/nova-crystal-hero.webp"
                  alt="NOVA 3D Sapphire and Gold Crystal Prism"
                  fill
                  priority
                  sizes="(max-width: 640px) 270px, 360px"
                  className="object-contain mix-blend-multiply dark:mix-blend-normal dark:rounded-full dark:shadow-2xl select-none"
                />
              </div>

              {/* Floating Chip 1: Mathematics (Top Left) */}
              <Link
                href="/subjects/mathematics"
                className="nova-float-delayed absolute left-0 top-4 z-10 flex items-center gap-2.5 rounded-2xl border border-nova-navy/[0.08] bg-white/92 px-3 py-2 shadow-academic backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#101B32]/90 sm:left-2 sm:top-6"
              >
                <SubjectSticker subject="mathematics" size="sm" />
                <div className="leading-tight">
                  <div className="text-xs font-bold text-nova-navy dark:text-white">
                    Mathematics
                  </div>
                  <div className="text-[10px] font-medium text-nova-navy/55 dark:text-white/55">
                    Proof &amp; Algebra
                  </div>
                </div>
              </Link>

              {/* Floating Chip 2: Physics (Top Right) */}
              <Link
                href="/subjects/physics"
                className="nova-float absolute right-0 top-8 z-10 flex items-center gap-2.5 rounded-2xl border border-nova-navy/[0.08] bg-white/92 px-3 py-2 shadow-academic backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#101B32]/90 sm:right-2 sm:top-10"
              >
                <SubjectSticker subject="physics" size="sm" />
                <div className="leading-tight">
                  <div className="text-xs font-bold text-nova-navy dark:text-white">
                    Physics
                  </div>
                  <div className="text-[10px] font-medium text-nova-navy/55 dark:text-white/55">
                    Theory &amp; Labs
                  </div>
                </div>
              </Link>

              {/* Floating Chip 3: Programming (Bottom Left) */}
              <Link
                href="/subjects/programming"
                className="nova-float absolute bottom-6 left-0 z-10 flex items-center gap-2.5 rounded-2xl border border-nova-navy/[0.08] bg-white/92 px-3 py-2 shadow-academic backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#101B32]/90 sm:bottom-8 sm:left-2"
              >
                <SubjectSticker subject="programming" size="sm" />
                <div className="leading-tight">
                  <div className="text-xs font-bold text-nova-navy dark:text-white">
                    AI &amp; Code
                  </div>
                  <div className="text-[10px] font-medium text-nova-navy/55 dark:text-white/55">
                    Algorithms
                  </div>
                </div>
              </Link>

              {/* Floating Chip 4: Olympiad Track (Bottom Right) */}
              <Link
                href="/olympiads"
                className="nova-float-delayed absolute bottom-4 right-0 z-10 flex items-center gap-2.5 rounded-2xl border border-nova-navy/[0.08] bg-white/92 px-3 py-2 shadow-academic backdrop-blur-md transition-transform hover:scale-105 dark:border-white/15 dark:bg-[#101B32]/90 sm:bottom-6 sm:right-2"
              >
                <SubjectSticker subject="olympiad" size="sm" />
                <div className="leading-tight">
                  <div className="text-xs font-bold text-nova-navy dark:text-white">
                    Olympiad Track
                  </div>
                  <div className="text-[10px] font-medium text-nova-navy/55 dark:text-white/55">
                    Grades 5–11
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
