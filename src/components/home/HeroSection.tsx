"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Compass, FlaskConical, Sparkles, Trophy } from "lucide-react";
import { Button } from "@/components/ui/Button";

const PILLARS = [
  { word: "LEARN", uz: "Chuqur akademik bilim" },
  { word: "INVESTIGATE", uz: "Ilmiy izlanish va tahlil" },
  { word: "COMPETE", uz: "Halol va nufuzli bellashuv" },
  { word: "CREATE", uz: "Texnologik yaratuvchanlik" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-nova-navy text-nova-white">
      {/* Layered Academic Gradient & Dot Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(49,86,163,0.42),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(214,173,85,0.16),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-nova-grid-dark bg-grid-28 opacity-40"
      />

      {/* Geometric Orbital SVG Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[560px] h-[560px] opacity-30 lg:opacity-45"
      >
        <motion.svg
          viewBox="0 0 500 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="w-full h-full"
        >
          <circle
            cx="250"
            cy="250"
            r="220"
            stroke="#D6AD55"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="250"
            cy="250"
            r="165"
            stroke="#4670C7"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
          <ellipse
            cx="250"
            cy="250"
            rx="210"
            ry="76"
            transform="rotate(-28 250 250)"
            stroke="#D6AD55"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <circle cx="415" cy="250" r="5" fill="#D6AD55" />
          <circle cx="104" cy="145" r="3.5" fill="#F5F6FA" />
          <circle cx="348" cy="390" r="4" fill="#4670C7" />
        </motion.svg>
      </div>

      <div className="nova-container relative py-16 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-nova-gold/35 bg-white/5 px-4 py-1.5 backdrop-blur-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-nova-gold" />
              <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.2em] text-nova-gold-soft">
                LEARN. INVESTIGATE. COMPETE. CREATE.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.08 }}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight text-white"
            >
              Bilim bilan yuksal.{" "}
              <span className="text-nova-gold">Izlanish bilan yarat.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.16 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-nova-white/80"
            >
              <strong className="font-semibold text-white">
                NOVA Science &amp; Olympiad Society
              </strong>{" "}
              — maktab o‘quvchilari uchun fan olimpiadalari, ilmiy tadqiqotlar,
              dasturlash va sun&apos;iy intellekt innovatsiyalari hamda akademik
              rivojlanishni birlashtiruvchi yagona akademik platforma.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <Button href="/olympiads" variant="gold" size="lg">
                <Trophy className="h-4 w-4" />
                Olimpiadalarni ko‘rish
                <ArrowRight className="h-4 w-4" />
              </Button>

              <Button
                href="/research"
                variant="outline"
                size="lg"
                className="!border-white/25 !text-white hover:!bg-white/10"
              >
                <FlaskConical className="h-4 w-4 text-nova-gold" />
                Ilmiy tadqiqotlar
              </Button>

              <Button
                href="/about"
                variant="ghost"
                size="lg"
                className="!text-nova-white/80 hover:!text-white hover:!bg-white/10"
              >
                <Compass className="h-4 w-4" />
                NOVA haqida
              </Button>
            </motion.div>
          </div>

          {/* Right Architectural Academic Emblem Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/15 bg-white/[0.05] backdrop-blur-md p-6 sm:p-8 shadow-academic-lg">
              {/* Top Star Coordinate Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-nova-gold">
                    Akademik Ekotizim
                  </p>
                  <p className="font-serif text-xl font-bold text-white mt-0.5">
                    To‘rt Tayanch Tamoyil
                  </p>
                </div>
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 36 36"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M18 3L20.8 15.2L33 18L20.8 20.8L18 33L15.2 20.8L3 18L15.2 15.2L18 3Z"
                    fill="#D6AD55"
                  />
                </svg>
              </div>

              {/* 4 Pillars Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {PILLARS.map((pillar, idx) => (
                  <div
                    key={pillar.word}
                    className="rounded-2xl border border-white/10 bg-nova-navy-deep/60 p-4 transition-colors hover:border-nova-gold/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-[0.16em] text-nova-gold">
                        {pillar.word}
                      </span>
                      <span className="font-mono text-[10px] text-white/40">
                        0{idx + 1}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-nova-white/80 leading-snug">
                      {pillar.uz}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-nova-blue/20 border border-nova-blue-light/30 px-4 py-3 text-xs text-nova-white/85">
                <span>Sinf toifalari: 5–6, 7–8 va 9–11</span>
                <span className="font-mono text-nova-gold">4 asosiy fan</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
