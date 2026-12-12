"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";

const NovaHero3D = dynamic(
  () => import("@/components/three/NovaHero3D").then((mod) => mod.NovaHero3D),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] items-center justify-center">
        <div className="h-44 w-44 rounded-full border border-nova-gold/30 bg-nova-blue/10 animate-pulse" />
      </div>
    ),
  }
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden nova-spatial-bg text-nova-white border-b border-white/10">
      {/* Fine Spatial Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-40"
      />

      <div className="nova-container relative pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6 z-10">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-nova-gold/35 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-nova-gold" />
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-nova-gold-soft">
                NOVA • Science &amp; Olympiad Society
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-serif text-4xl sm:text-6xl lg:text-[68px] font-bold leading-[1.04] tracking-tight text-white"
            >
              Explore{" "}
              <span className="bg-gradient-to-r from-nova-gold via-nova-gold-soft to-nova-cyan bg-clip-text text-transparent">
                Beyond Limits.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.16 }}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-nova-white/80"
            >
              An ambitious community of students exploring science, mastering
              knowledge and creating tomorrow&apos;s innovations.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="font-mono text-xs uppercase tracking-[0.26em] text-nova-gold/90"
            >
              LEARN. INVESTIGATE. COMPETE. CREATE.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Button href="#pillars" variant="gold" size="lg">
                Explore NOVA
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href="/membership"
                variant="outline"
                size="lg"
                className="!border-white/25 !text-white hover:!bg-white/10"
              >
                <Users className="h-4 w-4 text-nova-gold" />
                Join the Society
              </Button>
            </motion.div>

            {/* Quick Institutional Clarity Strip (10-second understanding) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="grid grid-cols-3 gap-3 pt-4 max-w-lg"
            >
              {[
                { label: "4 Pillars", sub: "Math, Physics, English, CS" },
                { label: "Grades 5–11", sub: "5–6 • 7–8 • 9–11 Tiers" },
                { label: "Open Access", sub: "Olympiads & Research" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5 backdrop-blur-sm"
                >
                  <div className="font-serif text-base font-bold text-nova-gold">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-nova-white/65 leading-snug mt-0.5">
                    {item.sub}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Interactive 3D Scientific Centerpiece */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.14 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto w-full max-w-[560px]">
              <NovaHero3D />
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/12 bg-nova-navy-deep/75 px-3.5 py-1 text-[11px] font-mono uppercase tracking-[0.18em] text-nova-white/65 backdrop-blur-md">
                NOVA Orbital Core • Interactive 3D
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <a
            href="#pillars"
            aria-label="Scroll to academic pillars"
            className="group inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.22em] text-nova-white/55 hover:text-nova-gold transition-colors"
          >
            <span>Discover</span>
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown className="h-4 w-4 text-nova-gold" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
