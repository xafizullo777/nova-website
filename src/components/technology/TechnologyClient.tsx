"use client";

import React, { useMemo, useState } from "react";
import {
  Atom,
  BrainCircuit,
  Code2,
  Rocket,
  ArrowRight,
  Terminal,
} from "lucide-react";
import type { TechCategory, TechProject } from "@/types";
import { SAMPLE_TECH_PROJECTS } from "@/data/technology";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Modal } from "@/components/ui/Modal";

const TECH_TABS: Array<TechCategory | "Barchasi"> = [
  "Barchasi",
  "Dasturlash",
  "Sun'iy intellekt",
  "Hackathon",
  "Fizika va dasturlash",
];

const CATEGORY_ICON: Record<TechCategory, React.ReactNode> = {
  Dasturlash: <Code2 className="h-5 w-5" />,
  "Sun'iy intellekt": <BrainCircuit className="h-5 w-5" />,
  Hackathon: <Rocket className="h-5 w-5" />,
  "Fizika va dasturlash": <Atom className="h-5 w-5" />,
};

export function TechnologyClient() {
  const [activeTab, setActiveTab] = useState<TechCategory | "Barchasi">("Barchasi");
  const [selected, setSelected] = useState<TechProject | null>(null);

  const filtered = useMemo(() => {
    if (activeTab === "Barchasi") return SAMPLE_TECH_PROJECTS;
    return SAMPLE_TECH_PROJECTS.filter((item) => item.category === activeTab);
  }, [activeTab]);

  return (
    <div className="py-12 sm:py-16">
      <div className="nova-container space-y-10">
        <SectionHeader
          eyebrow="Create • Texnologiya va Innovatsiya"
          title="Dasturlash, AI, Hackathon va Ilmiy Simulyatsiyalar"
          description="NOVA texnologiya yo‘nalishi dasturiy muhandislik, sun'iy intellekt tajribalari, jamoaviy hackathonlar hamda fizika-dasturlash kesimidagi hisoblash innovatsiyalariga qaratilgan."
        />

        <SampleNotice />

        {/* Four Focus Tracks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              cat: "Dasturlash" as TechCategory,
              desc: "Veb-vositalar, algoritmik vizualizatorlar va ochiq ta'lim dasturlari.",
            },
            {
              cat: "Sun'iy intellekt" as TechCategory,
              desc: "Ma'lumotlar tahlili, tabiiy tilni qayta ishlash va AI prototiplari.",
            },
            {
              cat: "Hackathon" as TechCategory,
              desc: "Cheklangan vaqtda jamoaviy texnik yechim va taqdimot yaratish.",
            },
            {
              cat: "Fizika va dasturlash" as TechCategory,
              desc: "Fizik jarayonlarni kod va sonli usullar orqali modellashtirish.",
            },
          ].map((track) => (
            <button
              key={track.cat}
              type="button"
              onClick={() => setActiveTab(track.cat)}
              className={`text-left nova-card p-5 transition-all nova-focus-ring ${
                activeTab === track.cat
                  ? "border-nova-blue dark:border-nova-gold ring-1 ring-nova-blue/30 dark:ring-nova-gold/30"
                  : "hover:border-nova-blue/40 dark:hover:border-nova-gold/40"
              }`}
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-nova-navy text-nova-gold dark:bg-nova-gold/15">
                {CATEGORY_ICON[track.cat]}
              </div>
              <h2 className="mt-3 font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                {track.cat}
              </h2>
              <p className="mt-1.5 text-xs text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                {track.desc}
              </p>
            </button>
          ))}
        </div>

        {/* Tab Strip */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Texnologiya yo‘nalishlari">
          {TECH_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors nova-focus-ring ${
                activeTab === tab
                  ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                  : "bg-nova-navy/5 text-nova-navy/75 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/75 dark:hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <EmptyState
            title="Ushbu yo‘nalishda loyiha topilmadi"
            description="Boshqa texnologiya toifasini tanlang yoki barcha namunaviy loyihalarni ko‘ring."
            actionLabel="Barcha loyihalar"
            onAction={() => setActiveTab("Barchasi")}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((proj) => (
              <article
                key={proj.id}
                className="nova-card nova-card-hover p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="blue">{proj.category}</Badge>
                    <Badge variant="sample">Namuna</Badge>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                    {proj.title}
                  </h3>

                  <p className="text-sm text-nova-navy/70 dark:text-nova-white/70 leading-relaxed">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 rounded-md border border-nova-navy/10 dark:border-white/12 bg-nova-white dark:bg-nova-navy-deep/60 px-2.5 py-1 font-mono text-[11px] text-nova-navy/80 dark:text-nova-white/80"
                      >
                        <Terminal className="h-3 w-3 text-nova-blue dark:text-nova-gold" />
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-nova-navy/8 dark:border-white/10 pt-4">
                  <span className="text-xs text-nova-navy/60 dark:text-nova-white/60">
                    {proj.stage}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelected(proj)}
                  >
                    Batafsil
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
        subtitle={selected ? `${selected.category} • ${selected.stage}` : undefined}
      >
        {selected && (
          <div className="space-y-5 text-sm text-nova-navy/80 dark:text-nova-white/80">
            <div className="flex flex-wrap gap-2">
              <Badge variant="blue">{selected.category}</Badge>
              <Badge variant="sample">Namuna konsepsiya</Badge>
            </div>
            <p className="leading-relaxed">{selected.summary}</p>
            <div className="rounded-xl border border-nova-navy/10 dark:border-white/10 p-4 bg-nova-white/60 dark:bg-nova-navy-deep/50 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-nova-blue dark:text-nova-gold">
                Asosiy maqsad
              </p>
              <p>{selected.objective}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {selected.stack.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" size="sm" onClick={() => setSelected(null)}>
                Yopish
              </Button>
              <Button
                href="/subjects/programming"
                variant="gold"
                size="sm"
                onClick={() => setSelected(null)}
              >
                Dasturlash yo‘nalishi
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
