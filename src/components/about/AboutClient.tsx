"use client";

import React from "react";
import {
  Award,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    code: "LEARN",
    title: "Chuqur va tizimli bilim",
    desc: "Yuzaki yodlash emas, balki fundamental tushunchalar va mantiqiy asoslarni puxta egallash.",
  },
  {
    code: "INVESTIGATE",
    title: "Ilmiy izlanish madaniyati",
    desc: "Savol qo‘yish, tajriba o‘tkazish, dalillarni tekshirish va ilmiy xulosa chiqarish.",
  },
  {
    code: "COMPETE",
    title: "Halol akademik bellashuv",
    desc: "Olimpiadalar orqali o‘z salohiyatini xolis sinash va xalqaro mezonlarga intilish.",
  },
  {
    code: "CREATE",
    title: "Amaliy yaratuvchanlik",
    desc: "Bilimni dasturiy yechimlar, AI prototiplari va ilmiy loyihalarga aylantirish.",
  },
];

const ROADMAP = [
  {
    phase: "1-bosqich (Hozirgi)",
    title: "Frontend platforma va dizayn tizimi",
    status: "Faol",
    desc: "Barcha 12 ta akademik sahifa, yagona dizayn tizimi, responsive mobil interfeys va ochiq tuzilma.",
  },
  {
    phase: "2-bosqich (Rejalashtirilgan)",
    title: "Backend, ma'lumotlar bazasi va rasmiy e'lonlar",
    status: "Keyingi qadam",
    desc: "Haqiqiy olimpiada sanalari, ro‘yxatdan o‘tish tizimi, resurslar kutubxonasi va tasdiqlangan natijalar arxivi.",
  },
  {
    phase: "3-bosqich (Istiqbol)",
    title: "Maktablararo akademik tarmoq",
    status: "Uzoq muddatli",
    desc: "Qo‘shma olimpiadalar, yosh tadqiqotchilar jurnali va maktablararo mentorlik ekotizimi.",
  },
];

export function AboutClient() {
  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-16">
        {/* Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeader
              eyebrow="Biz haqimizda"
              title="NOVA — Science & Olympiad Society"
              description="NOVA maktab o‘quvchilari uchun olimpiadalar, ilmiy tadqiqotlar, zamonaviy texnologiya va akademik rivojlanishni birlashtiruvchi mustaqil ta'lim va ilm-fan jamiyatidir."
            />
            <p className="text-sm sm:text-base leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
              Bizning maqsadimiz — maktab davridanoq kuchli ilmiy muhit,
              akademik halollik va zamonaviy universitet darajasidagi fikrlash
              madaniyatini shakllantirish. NOVA o‘quvchilarga nafaqat
              musobaqalarda qatnashish, balki izlanish olib borish va o‘z
              g‘oyalarini hayotga tatbiq etish uchun tizimli maydon yaratadi.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="/olympiads" variant="primary" size="md">
                Olimpiadalarni ko‘rish
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button href="/team" variant="outline" size="md">
                NOVA jamoasi
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-nova-navy text-nova-white p-6 sm:p-8 space-y-5 shadow-academic">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-nova-gold">
                <Sparkles className="h-4 w-4" />
                <span>Shiorimiz</span>
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-white">
                LEARN. INVESTIGATE. COMPETE. CREATE.
              </p>
              <p className="text-sm text-nova-white/75 leading-relaxed">
                &ldquo;Bilim bilan yuksal. Izlanish bilan yarat.&rdquo; — NOVA
                jamiyatining har bir dasturi, olimpiadasi va tadqiqot tashabbusi
                ushbu g‘oyaga tayanadi.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-white/10 text-xs">
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-nova-gold font-semibold">4 asosiy fan</div>
                  <div className="text-nova-white/70 mt-0.5">
                    Matematika, Fizika, Ingliz tili, Dasturlash
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 p-3">
                  <div className="text-nova-gold font-semibold">3 sinf toifasi</div>
                  <div className="text-nova-white/70 mt-0.5">
                    5–6, 7–8 va 9–11-sinflar
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars */}
        <FadeIn className="space-y-8">
          <SectionHeader
            eyebrow="Tamoyillar"
            title="To‘rtta Asosiy Qadriyat"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLARS.map((p, idx) => (
              <div key={p.code} className="nova-card p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">{p.code}</Badge>
                  <span className="font-mono text-xs text-nova-navy/40 dark:text-white/40">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                  {p.title}
                </h3>
                <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Academic Standards */}
        <FadeIn className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <ShieldCheck className="h-5 w-5" />,
              title: "Akademik halollik",
              text: "Barcha olimpiada va tadqiqot ishlari mustaqil fikr, aniq manba va xolis baholash tamoyillariga asoslanadi.",
            },
            {
              icon: <FlaskConical className="h-5 w-5" />,
              title: "Ilmiy yondashuv",
              text: "Natijalar tasdiqlangan ma'lumotlar va tizimli tahlil asosida shakllantiriladi, sun'iy raqamlar qo‘llanilmaydi.",
            },
            {
              icon: <BookOpen className="h-5 w-5" />,
              title: "Ochiq rivojlanish muhiti",
              text: "Har bir o‘quvchi o‘z sinf toifasiga mos akademik yo‘l xaritasi orqali bosqichma-bosqich o‘sish imkoniyatiga ega.",
            },
          ].map((item) => (
            <div key={item.title} className="nova-card p-6 space-y-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                {item.title}
              </h3>
              <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </FadeIn>

        {/* Roadmap */}
        <FadeIn className="space-y-8">
          <SectionHeader
            eyebrow="Rivojlanish bosqichlari"
            title="Platforma Yo‘l Xaritasi"
            description="NOVA bosqichma-bosqich kengaytiriladigan modulli arxitektura asosida qurilgan."
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROADMAP.map((step) => (
              <div key={step.phase} className="nova-card p-6 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-nova-blue dark:text-nova-gold font-semibold">
                    {step.phase}
                  </span>
                  <Badge variant={step.status === "Faol" ? "success" : "neutral"}>
                    {step.status}
                  </Badge>
                </div>
                <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                  {step.title}
                </h3>
                <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* Bottom Navigation Callout */}
        <div className="rounded-2xl border border-nova-navy/10 dark:border-white/10 bg-white dark:bg-nova-dark-surface p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-nova-navy text-nova-gold">
              <Compass className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                Platforma bo‘limlarini o‘rganing
              </h3>
              <p className="mt-1 text-sm text-nova-navy/70 dark:text-nova-white/70">
                Olimpiadalar, fan dasturlari, tadqiqotlar va texnologiya
                yo‘nalishlari bilan yaqindan tanishing.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Button href="/academics" variant="outline" size="sm">
              <Layers className="h-4 w-4" />
              Akademik ta&apos;lim
            </Button>
            <Button href="/events" variant="gold" size="sm">
              <Award className="h-4 w-4" />
              Tadbirlar
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
