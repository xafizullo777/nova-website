"use client";

import { useState, useMemo } from "react";
import { FlaskConical, User, Sparkles, ArrowUpRight, Cpu } from "lucide-react";
import type { ResearchCategory, ResearchItem } from "@/types";
import { SAMPLE_RESEARCH } from "@/data/research";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";

const RESEARCH_CATEGORIES: (ResearchCategory | "All")[] = [
  "All",
  "Scientific Project",
  "Research Paper",
  "Tech & AI Innovation",
  "Presentation",
];

export function ResearchClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    ResearchCategory | "All"
  >("All");
  const [activeItem, setActiveItem] = useState<ResearchItem | null>(null);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return SAMPLE_RESEARCH;
    return SAMPLE_RESEARCH.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageHero
        eyebrow="Discovery & Engineering"
        title="Research & Innovation"
        description="Student-led scientific investigations, peer-reviewed research papers, AI & software prototypes, and technical symposium presentations mentored by NOVA faculty."
        badgeText="Scientific Inquiry + Tech Labs"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SampleNotice message="Representative sample research and technology entries are displayed to demonstrate the NOVA publication format. Official student papers and approved prototypes will be published upon faculty review." />

        {/* Category Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {RESEARCH_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === category
                  ? "bg-nova-gold text-nova-navy"
                  : "border border-nova-navy/15 bg-white text-nova-navy/75 hover:border-nova-gold/50 dark:border-white/15 dark:bg-nova-navy-light/50 dark:text-nova-white/75"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="mt-8">
          {filteredItems.length === 0 ? (
            <EmptyState
              title="No research entries in this category"
              description="Select another category to view sample scientific and technology projects."
              actionLabel="Show All"
              onAction={() => setSelectedCategory("All")}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-nova-navy/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-nova-gold/40 hover:shadow-lg dark:border-white/10 dark:bg-nova-navy-light/55"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">{item.category}</Badge>
                        <Badge variant="blue">{item.field}</Badge>
                      </div>
                      {item.isSample && (
                        <span className="rounded-md border border-nova-navy/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nova-navy/55 dark:border-white/15 dark:text-nova-white/55">
                          Sample
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-bold text-nova-navy transition-colors group-hover:text-nova-blue dark:text-nova-white dark:group-hover:text-nova-gold">
                      {item.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                      {item.summary}
                    </p>

                    {item.stack && item.stack.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {item.stack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1 rounded-md border border-nova-navy/10 bg-nova-navy/[0.03] px-2.5 py-1 text-[11px] font-medium text-nova-navy/75 dark:border-white/10 dark:bg-white/[0.04] dark:text-nova-white/75"
                          >
                            <Cpu className="h-3 w-3 text-nova-gold" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-nova-navy/10 pt-4 text-xs dark:border-white/10">
                    <div className="flex items-center gap-1.5 text-nova-navy/65 dark:text-nova-white/65">
                      <User className="h-3.5 w-3.5 text-nova-gold" />
                      <span>{item.mentor}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="inline-flex items-center gap-1 font-semibold text-nova-blue hover:text-nova-gold dark:text-nova-gold"
                    >
                      Inspect Abstract
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title ?? ""}
        subtitle={
          activeItem ? `${activeItem.category} • ${activeItem.field}` : undefined
        }
      >
        {activeItem && (
          <div className="space-y-5 text-sm">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="gold">{activeItem.category}</Badge>
              <Badge variant="blue">{activeItem.presentationFormat}</Badge>
              {activeItem.isSample && <Badge variant="neutral">Sample</Badge>}
            </div>

            <div>
              <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
                <FlaskConical className="h-3.5 w-3.5 text-nova-gold" />
                Summary
              </h4>
              <p className="mt-1.5 leading-relaxed text-nova-navy/80 dark:text-nova-white/80">
                {activeItem.summary}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
                Methodology
              </h4>
              <p className="mt-1.5 leading-relaxed text-nova-navy/80 dark:text-nova-white/80">
                {activeItem.methodology}
              </p>
            </div>

            <div>
              <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/60 dark:text-nova-white/60">
                <Sparkles className="h-3.5 w-3.5 text-nova-gold" />
                Expected Outcome
              </h4>
              <p className="mt-1.5 leading-relaxed text-nova-navy/80 dark:text-nova-white/80">
                {activeItem.outcome}
              </p>
            </div>

            <div className="rounded-xl border border-nova-navy/10 bg-nova-navy/[0.025] p-4 text-xs dark:border-white/10 dark:bg-white/[0.03]">
              <p className="text-nova-navy/75 dark:text-nova-white/75">
                <strong>Contributors:</strong> {activeItem.authors.join(", ")}
              </p>
              <p className="mt-1 text-nova-navy/75 dark:text-nova-white/75">
                <strong>Supervision:</strong> {activeItem.mentor}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
