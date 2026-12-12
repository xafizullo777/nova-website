"use client";

import React, { useMemo, useState } from "react";
import { Calendar, Globe2, MapPin, Users, ArrowRight } from "lucide-react";
import type { EventCategory, EventItem } from "@/types";
import { SAMPLE_EVENTS } from "@/data/events";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";

const EVENT_CATEGORIES: Array<EventCategory | "Barchasi"> = [
  "Barchasi",
  "NOVA tadbiri",
  "Maktablararo hamkorlik",
  "Xalqaro tanlov",
];

const SEASONS = ["Barcha fasllar", "Kuz", "Qish", "Bahor", "Yoz"];

export function EventsClient() {
  const [category, setCategory] = useState<EventCategory | "Barchasi">("Barchasi");
  const [season, setSeason] = useState("Barcha fasllar");
  const [selected, setSelected] = useState<EventItem | null>(null);

  const filtered = useMemo(() => {
    return SAMPLE_EVENTS.filter((evt) => {
      const catOk = category === "Barchasi" || evt.category === category;
      const seasonOk =
        season === "Barcha fasllar" || evt.monthTag === season;
      return catOk && seasonOk;
    });
  }, [category, season]);

  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-10">
        <SectionHeader
          eyebrow="Tadbirlar va taqvim"
          title="NOVA Tadbirlari, Hamkorlik va Xalqaro Tanlovlar"
          description="Akademik seminarlar, maktablararo hamkorlik bellashuvlari va nufuzli xalqaro olimpiadalar hamda ilmiy tanlovlar haqidagi ochiq ma'lumotlar taqvimi."
        />

        <SampleNotice />

        {/* Filter Controls */}
        <div className="nova-card p-4 sm:p-5 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Tadbir turi bo‘yicha filtrlash">
            {EVENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors nova-focus-ring ${
                  category === cat
                    ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                    : "bg-nova-navy/5 text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Fasl bo‘yicha filtrlash">
            {SEASONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeason(s)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors nova-focus-ring ${
                  season === s
                    ? "bg-nova-blue text-white dark:bg-nova-blue-light"
                    : "border border-nova-navy/12 dark:border-white/12 text-nova-navy/75 dark:text-white/75 hover:border-nova-blue dark:hover:border-nova-gold"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Timeline List */}
        {filtered.length === 0 ? (
          <EmptyState
            title="Tanlangan taqvim bo‘yicha tadbir topilmadi"
            description="Boshqa fasl yoki tadbir toifasini tanlab ko‘ring."
            actionLabel="Taqvimni tiklash"
            onAction={() => {
              setCategory("Barchasi");
              setSeason("Barcha fasllar");
            }}
          />
        ) : (
          <div className="space-y-4">
            {filtered.map((evt) => (
              <article
                key={evt.id}
                className="nova-card nova-card-hover p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="flex flex-col sm:flex-row gap-5 items-start">
                  <div className="shrink-0 w-full sm:w-28 rounded-xl bg-nova-navy text-nova-white dark:bg-nova-navy-deep border border-nova-gold/30 p-3 text-center">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-nova-gold">
                      Namuna
                    </div>
                    <div className="mt-1 font-serif text-xl font-bold">
                      {evt.monthTag}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{evt.category}</Badge>
                      <Badge variant="sample">Namuna taqvim</Badge>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-nova-navy dark:text-nova-white">
                      {evt.title}
                    </h3>
                    <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed max-w-2xl">
                      {evt.summary}
                    </p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-nova-navy/65 dark:text-nova-white/65">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                        {evt.dateLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                        {evt.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-nova-blue dark:text-nova-gold" />
                        {evt.eligibility}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelected(evt)}
                  >
                    Tafsilotlar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* International Competitions Info Banner */}
        <div className="rounded-2xl bg-nova-navy text-nova-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-nova-gold">
              <Globe2 className="h-4 w-4" />
              <span>Xalqaro yo‘nalish</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Xalqaro Fan Olimpiadalari va Ilmiy Tanlovlarga Tizimli Tayyorgarlik
            </h3>
            <p className="text-sm text-nova-white/75 leading-relaxed">
              NOVA ichki olimpiadalari va tadqiqot seminarlari o‘quvchilarni
              respublika hamda xalqaro darajadagi tanlovlarga bosqichma-bosqich
              tayyorlash uchun akademik ko‘prik vazifasini bajaradi.
            </p>
          </div>
          <Button href="/olympiads" variant="gold" size="md" className="shrink-0">
            Olimpiada yo‘nalishlari
          </Button>
        </div>
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.category} • ${selected.dateLabel}` : undefined}
      >
        {selected && (
          <div className="space-y-5 text-sm text-nova-navy/80 dark:text-nova-white/80">
            <div className="flex flex-wrap gap-2">
              <Badge variant="blue">{selected.category}</Badge>
              <Badge variant="sample">Namuna ma&apos;lumot</Badge>
            </div>
            <p className="leading-relaxed">{selected.summary}</p>
            <dl className="space-y-2 rounded-xl border border-nova-navy/10 dark:border-white/10 p-4 bg-nova-white/60 dark:bg-nova-navy-deep/50 text-xs sm:text-sm">
              <div>
                <dt className="inline font-semibold">Vaqt: </dt>
                <dd className="inline">{selected.dateLabel}</dd>
              </div>
              <div>
                <dt className="inline font-semibold">Manzil / Format: </dt>
                <dd className="inline">{selected.location}</dd>
              </div>
              <div>
                <dt className="inline font-semibold">Ishtirokchilar: </dt>
                <dd className="inline">{selected.eligibility}</dd>
              </div>
            </dl>
            <div className="flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setSelected(null)}>
                Yopish
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
