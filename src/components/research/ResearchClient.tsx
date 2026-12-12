"use client";

import React, { useMemo, useState } from "react";
import {
  FileText,
  FlaskConical,
  Presentation,
  Search,
  UserCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import type { ResearchCategory, ResearchItem } from "@/types";
import { SAMPLE_RESEARCH } from "@/data/research";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";

const CATEGORIES: Array<ResearchCategory | "Barchasi"> = [
  "Barchasi",
  "Ilmiy loyiha",
  "Tadqiqot maqolasi",
  "Taqdimot va natija",
];

export function ResearchClient() {
  const [category, setCategory] = useState<ResearchCategory | "Barchasi">("Barchasi");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<ResearchItem | null>(null);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAMPLE_RESEARCH.filter((item) => {
      const catOk = category === "Barchasi" || item.category === category;
      const qOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.field.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-10">
        <SectionHeader
          eyebrow="Investigate • Ilmiy tadqiqotlar"
          title="Ilmiy Loyihalar, Maqolalar va Taqdimotlar"
          description="NOVA tadqiqot yo‘nalishi o‘quvchilarda ilmiy gipoteza qo‘yish, rahbar ustoz bilan izlanish olib borish va natijalarni akademik mezonlarda taqdim etish ko‘nikmasini rivojlantiradi."
        />

        <SampleNotice />

        {/* Research Pillars Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: <FlaskConical className="h-5 w-5" />,
              title: "Ilmiy loyihalar",
              text: "Aniq muammo, metodologiya va amaliy tahlilga asoslangan o‘quvchi loyihalari.",
            },
            {
              icon: <FileText className="h-5 w-5" />,
              title: "Tadqiqot maqolalari",
              text: "Abstrakt, metodika, natija va manbalar tizimiga rioya qilingan akademik ishlar.",
            },
            {
              icon: <Presentation className="h-5 w-5" />,
              title: "Natijalar va taqdimotlar",
              text: "Poster sessiyalari, kollokviumlar va hakamlar oldida ochiq ilmiy himoya.",
            },
          ].map((pillar) => (
            <div key={pillar.title} className="nova-card p-5 space-y-2.5">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/10 dark:bg-nova-gold/15 text-nova-blue dark:text-nova-gold">
                {pillar.icon}
              </div>
              <h2 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                {pillar.title}
              </h2>
              <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="nova-card p-4 sm:p-5 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Tadqiqot turi bo‘yicha filtrlash">
            {CATEGORIES.map((cat) => (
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

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-nova-navy/45 dark:text-white/45" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mavzu yoki soha bo‘yicha qidirish..."
              aria-label="Tadqiqotlarni qidirish"
              className="w-full rounded-xl border border-nova-navy/15 dark:border-white/15 bg-nova-white/60 dark:bg-nova-navy-deep/70 pl-10 pr-4 py-2 text-sm text-nova-navy dark:text-nova-white placeholder:text-nova-navy/45 dark:placeholder:text-white/45 nova-focus-ring"
            />
          </div>
        </div>

        {/* Research List */}
        {items.length === 0 ? (
          <EmptyState
            title="Mos tadqiqot materiali topilmadi"
            description="Qidiruv so‘rovi yoki tanlangan toifa bo‘yicha namunaviy tadqiqot topilmadi."
            actionLabel="Barchasini ko‘rsatish"
            onAction={() => {
              setCategory("Barchasi");
              setQuery("");
            }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="nova-card nova-card-hover p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="blue">{item.category}</Badge>
                      <Badge variant="neutral">{item.field}</Badge>
                    </div>
                    <Badge variant="sample">Namuna</Badge>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug text-nova-navy dark:text-nova-white">
                    {item.title}
                  </h3>

                  <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                    {item.summary}
                  </p>

                  <dl className="space-y-2 rounded-xl bg-nova-white/80 dark:bg-nova-navy-deep/55 border border-nova-navy/8 dark:border-white/10 p-3.5 text-xs">
                    <div className="flex items-start gap-2">
                      <Users className="h-3.5 w-3.5 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                      <div>
                        <dt className="inline font-semibold text-nova-navy dark:text-nova-white">
                          Loyiha mualliflari:{" "}
                        </dt>
                        <dd className="inline text-nova-navy/75 dark:text-nova-white/75">
                          {item.authors.join(", ")}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <UserCheck className="h-3.5 w-3.5 shrink-0 mt-0.5 text-nova-blue dark:text-nova-gold" />
                      <div>
                        <dt className="inline font-semibold text-nova-navy dark:text-nova-white">
                          Rahbar ustoz:{" "}
                        </dt>
                        <dd className="inline text-nova-navy/75 dark:text-nova-white/75">
                          {item.mentor}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </div>

                <div className="flex items-center justify-between border-t border-nova-navy/8 dark:border-white/10 pt-4">
                  <span className="text-xs text-nova-navy/60 dark:text-nova-white/60">
                    {item.presentationFormat}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelected(item)}
                  >
                    Tafsilotlar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ""}
        subtitle={selected ? `${selected.category} • ${selected.field} • Namuna` : undefined}
      >
        {selected && (
          <div className="space-y-5 text-sm text-nova-navy/80 dark:text-nova-white/80">
            <div className="flex flex-wrap gap-2">
              <Badge variant="blue">{selected.category}</Badge>
              <Badge variant="sample">Namuna yozuv</Badge>
            </div>
            <p className="leading-relaxed">{selected.summary}</p>
            <div className="space-y-3 rounded-xl border border-nova-navy/10 dark:border-white/10 p-4 bg-nova-white/60 dark:bg-nova-navy-deep/50">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                  Metodologiya
                </p>
                <p className="mt-1">{selected.methodology}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                  Kutilayotgan natija
                </p>
                <p className="mt-1">{selected.outcome}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                  Taqdimot formati
                </p>
                <p className="mt-1">{selected.presentationFormat}</p>
              </div>
            </div>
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
