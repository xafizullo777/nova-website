"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NovaHero3D = dynamic(
  () => import("@/components/three/NovaHero3D").then((mod) => mod.NovaHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[260px] sm:h-[400px] lg:h-[460px] items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-nova-gold/25 bg-nova-blue/10 animate-pulse" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden nova-spatial-bg text-nova-white border-b border-white/10">
      {/* Subtle Architectural Coordinate Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-25"
      />

      <div className="nova-container relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Typography & Institutional Identity */}
          <div className="lg:col-span-6 space-y-5 z-10">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 border-l-2 border-nova-gold pl-3"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-nova-gold">
                NOVA • Science &amp; Olympiad Society
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
              className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-bold leading-[1.06] tracking-tight text-nova-white"
            >
              Explore{" "}
              <span className="text-nova-gold">Beyond Limits.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-nova-white/80"
            >
              An ambitious community of students exploring science, mastering
              knowledge and creating tomorrow&apos;s innovations.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="font-mono text-[11px] uppercase tracking-[0.24em] text-nova-white/60"
            >
              LEARN. INVESTIGATE. COMPETE. CREATE.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Button href="#pillars" variant="gold" size="lg">
                Explore NOVA
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href="/membership"
                variant="outline"
                size="lg"
                className="!border-white/25 !text-nova-white hover:!bg-white/10"
              >
                <Users className="h-4 w-4 text-nova-gold" />
                Join the Society
              </Button>
            </motion.div>

            {/* Clean Editorial Key Facts Bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 border-t border-white/10 pt-5 max-w-xl"
            >
              {[
                { label: "4 Pillars", sub: "Math, Physics, English & CS" },
                { label: "Grades 5–11", sub: "Three Progressive Tiers" },
                { label: "Open Access", sub: "Olympiads & Research" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="font-serif text-lg font-bold text-nova-gold">
                    {item.label}
                  </div>
                  <div className="text-xs text-nova-white/65 mt-0.5">
                    {item.sub}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Single Architectural 3D Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="lg:col-span-6 relative"
          >
            <div className="mx-auto w-full max-w-[540px]">
              <NovaHero3D />
            </div>
          </motion.div>
        </div>

        {/* Restrained Scroll Indicator */}
        <div className="mt-6 sm:mt-8 flex justify-center">
          <a
            href="#pillars"
            aria-label="Scroll to academic pillars"
            className="group inline-flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.24em] text-nova-white/50 hover:text-nova-gold transition-colors"
          >
            <span>Discover</span>
            <ChevronDown className="h-4 w-4 text-nova-gold transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
