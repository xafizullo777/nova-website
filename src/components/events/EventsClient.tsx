"use client";

import { useState, useMemo } from "react";
import { Calendar, MapPin, Users, Sparkles } from "lucide-react";
import type { EventCategory } from "@/types";
import { SAMPLE_EVENTS } from "@/data/events";
import { PageHero } from "@/components/ui/PageHero";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

const EVENT_CATEGORIES: (EventCategory | "All")[] = [
  "All",
  "NOVA Event",
  "Inter-School Collaboration",
  "International Competition",
];

export function EventsClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    EventCategory | "All"
  >("All");

  const filteredEvents = useMemo(() => {
    if (selectedCategory === "All") return SAMPLE_EVENTS;
    return SAMPLE_EVENTS.filter((event) => event.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div>
      <PageHero
        eyebrow="Academic Calendar"
        title="Events & Symposia"
        description="Upcoming NOVA lectures, seasonal olympiad orientations, inter-school science cups, and international competition briefings."
        badgeText="Community & Outreach"
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SampleNotice message="Sample calendar entries illustrate the NOVA event format. Confirmed official dates and registration links will be published once finalized by the Events & Communications Division." />

        {/* Category Filters */}
        <div className="mt-8 flex flex-wrap gap-2">
          {EVENT_CATEGORIES.map((category) => (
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

        {/* Event List */}
        <div className="mt-8">
          {filteredEvents.length === 0 ? (
            <EmptyState
              title="No events in this category"
              description="Switch categories to explore other planned NOVA academic events."
              actionLabel="View All Events"
              onAction={() => setSelectedCategory("All")}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredEvents.map((event) => (
                <article
                  key={event.id}
                  className="flex flex-col justify-between rounded-2xl border border-nova-navy/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-nova-gold/40 hover:shadow-lg dark:border-white/10 dark:bg-nova-navy-light/55"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">{event.category}</Badge>
                        <Badge variant="blue">{event.monthTag}</Badge>
                      </div>
                      {event.isSample && (
                        <span className="rounded-md border border-nova-navy/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-nova-navy/55 dark:border-white/15 dark:text-nova-white/55">
                          Sample
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                      {event.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                      {event.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 border-t border-nova-navy/10 pt-4 text-xs text-nova-navy/70 dark:border-white/10 dark:text-nova-white/70">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-nova-gold" />
                      <span>
                        <strong>Schedule:</strong> {event.dateLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-nova-gold" />
                      <span>
                        <strong>Venue:</strong> {event.location}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 shrink-0 text-nova-gold" />
                      <span>
                        <strong>Eligibility:</strong> {event.eligibility}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-nova-navy/60 dark:text-nova-white/60">
          <Sparkles className="h-3.5 w-3.5 text-nova-gold" />
          <span>
            Interactive event RSVP and automated reminders activate with the
            Student Dashboard phase.
          </span>
        </div>
      </section>
    </div>
  );
}
