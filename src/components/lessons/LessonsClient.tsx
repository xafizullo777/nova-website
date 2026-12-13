"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ExternalLink,
  Image as ImageIcon,
  PlayCircle,
  Plus,
  Video,
  X,
} from "lucide-react";
import { useAuth, type LessonItem } from "@/lib/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const SUBJECT_LABELS: Record<SubjectSlug | "all", string> = {
  all: "Barchasi",
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

const CATEGORY_FILTERS: Array<LessonItem["category"] | "all"> = [
  "all",
  "Video dars",
  "Video yechim",
  "Konspekt / Rasm",
];

export function extractYouTubeId(url: string): string | null {
  try {
    const trimmed = url.trim();
    const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
    if (shortMatch) return shortMatch[1];
    const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
    if (watchMatch) return watchMatch[1];
    const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
    if (shortsMatch) return shortsMatch[1];
    const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
    if (embedMatch) return embedMatch[1];
    return null;
  } catch {
    return null;
  }
}

export function LessonsClient() {
  const { user, lessons } = useAuth();
  const [subjectFilter, setSubjectFilter] = useState<SubjectSlug | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<
    LessonItem["category"] | "all"
  >("all");
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      const okSub = subjectFilter === "all" || l.subjectSlug === subjectFilter;
      const okCat = categoryFilter === "all" || l.category === categoryFilter;
      return okSub && okCat;
    });
  }, [lessons, subjectFilter, categoryFilter]);

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/olympiad-observatory.webp"
            alt="NOVA Darslar foni"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right opacity-80"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/95 via-[#0B1324]/80 to-[#0B1324]/30"
          />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                <PlayCircle className="h-3.5 w-3.5" />
                NOVA Media Kutubxonasi
              </span>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                Darslar, Video Yechimlar va Materiallar
              </h1>
              <p className="mt-1 text-xs text-white/75 sm:text-sm">
                Olimpiada masalalarining video yechimlari, mavzu darslari va
                foydali konspektlar.
              </p>
            </div>

            {user?.role === "admin" && (
              <Link
                href="/admin"
                className="inline-flex items-center gap-1.5 self-start rounded-full bg-nova-gold px-4 py-2 text-xs font-bold text-nova-navy transition hover:bg-nova-gold-soft"
              >
                <Plus className="h-4 w-4" />
                Yangi dars qo&apos;shish
              </Link>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {(
              ["all", "mathematics", "physics", "english", "programming"] as const
            ).map((slug) => {
              const active = subjectFilter === slug;
              return (
                <button
                  key={slug}
                  type="button"
                  onClick={() => setSubjectFilter(slug)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                      : "border border-nova-navy/10 bg-white text-nova-navy/75 hover:border-nova-blue/40 dark:border-white/12 dark:bg-[#101B32] dark:text-white/80"
                  }`}
                >
                  {SUBJECT_LABELS[slug]}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_FILTERS.map((cat) => {
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                    active
                      ? "bg-nova-navy text-white dark:bg-white/20 dark:text-white"
                      : "bg-nova-navy/5 text-nova-navy/65 hover:bg-nova-navy/10 dark:bg-white/5 dark:text-white/65"
                  }`}
                >
                  {cat === "all" ? "Barcha turlar" : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Lessons Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-10 text-center shadow-sm dark:border-white/10 dark:bg-[#101B32]">
            <BookOpen className="mx-auto h-10 w-10 text-nova-navy/30 dark:text-white/30" />
            <p className="mt-3 font-display text-base font-extrabold text-nova-navy dark:text-white">
              Hozircha darslar joylanmagan
            </p>
            <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
              Admin panelidan yangi video dars, yechim yoki rasm qo&apos;shilgach
              shu yerda ko&apos;rinadi.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filtered.map((lesson) => {
              const ytId = lesson.videoUrl
                ? extractYouTubeId(lesson.videoUrl)
                : null;
              return (
                <article
                  key={lesson.id}
                  className="flex flex-col overflow-hidden rounded-3xl border border-nova-navy/[0.08] bg-white shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                >
                  {/* Video Player (if YouTube) */}
                  {ytId && (
                    <div className="relative aspect-video w-full bg-[#0B1324]">
                      <iframe
                        src={`https://www.youtube.com/embed/${ytId}`}
                        title={lesson.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    </div>
                  )}

                  {/* Image / Diagram (click to zoom) */}
                  {lesson.imageUrl && (
                    <button
                      type="button"
                      onClick={() => setZoomImage(lesson.imageUrl || null)}
                      className="group relative block w-full overflow-hidden border-b border-nova-navy/10 bg-[#F5F6FA] dark:border-white/10 dark:bg-[#0B1324]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={lesson.imageUrl}
                        alt={lesson.title}
                        className="max-h-72 w-full object-contain transition group-hover:scale-[1.01]"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#0B1324]/80 px-2.5 py-1 text-[10px] font-bold text-white">
                        <ImageIcon className="h-3 w-3" />
                        Kattalashtirish
                      </span>
                    </button>
                  )}

                  <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">
                          {SUBJECT_LABELS[lesson.subjectSlug]}
                        </Badge>
                        <span className="rounded-full bg-nova-blue/10 px-2.5 py-0.5 text-[11px] font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                          {lesson.category}
                        </span>
                        <span className="text-[11px] font-semibold text-nova-navy/55 dark:text-white/55">
                          {lesson.gradeCategory}
                        </span>
                      </div>

                      <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
                        {lesson.title}
                      </h2>

                      {lesson.description && (
                        <p className="whitespace-pre-line text-xs leading-relaxed text-nova-navy/75 dark:text-white/75">
                          {lesson.description}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between border-t border-nova-navy/10 pt-3 text-[11px] text-nova-navy/55 dark:border-white/10 dark:text-white/55">
                      <span>{lesson.createdAt}</span>
                      {lesson.videoUrl && !ytId && (
                        <a
                          href={lesson.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-nova-blue hover:underline dark:text-nova-gold"
                        >
                          <Video className="h-3.5 w-3.5" />
                          Videoni ochish
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Image Lightbox */}
      {zoomImage && (
        <div
          onClick={() => setZoomImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setZoomImage(null)}
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
            aria-label="Yopish"
          >
            <X className="h-5 w-5" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={zoomImage}
            alt="Kattalashtirilgan rasm"
            className="max-h-[90vh] max-w-[95vw] rounded-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
}
