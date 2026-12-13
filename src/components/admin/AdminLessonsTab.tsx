"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  PlayCircle,
  Trash2,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useAuth, type LessonItem } from "@/lib/auth/AuthProvider";
import type { SubjectSlug } from "@/types";

const SUBJECT_LABELS: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function AdminLessonsTab() {
  const {
    lessons,
    createLesson,
    deleteLesson,
    uploadMediaImage,
    deleteMediaImage,
  } = useAuth();

  const [title, setTitle] = useState("");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [gradeCategory, setGradeCategory] = useState("5–11-sinflar");
  const [category, setCategory] =
    useState<LessonItem["category"]>("Video yechim");
  const [videoUrl, setVideoUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    const res = await uploadMediaImage(file, "lessons");
    setUploading(false);
    if (!res.ok || !res.url) {
      setError(res.error || "Rasmni yuklashda xatolik yuz berdi.");
      return;
    }
    setImageUrl(res.url);
    if (fileRef.current) fileRef.current.value = "";
  };

  const handleRemoveUploadedImage = async () => {
    const prevUrl = imageUrl;
    setImageUrl("");
    if (prevUrl) {
      await deleteMediaImage(prevUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!title.trim()) {
      setError("Dars sarlavhasini kiriting.");
      return;
    }
    if (!videoUrl.trim() && !imageUrl.trim() && !description.trim()) {
      setError("Kamida YouTube havola, rasm yoki matnli izoh kiriting.");
      return;
    }

    setSaving(true);
    const res = await createLesson({
      title,
      subjectSlug,
      gradeCategory,
      category,
      videoUrl: videoUrl.trim() || null,
      imageUrl: imageUrl.trim() || null,
      description,
    });
    setSaving(false);

    if (!res.ok) {
      setError(res.error || "Saqlashda xatolik yuz berdi.");
      return;
    }

    setTitle("");
    setVideoUrl("");
    setImageUrl("");
    setDescription("");
    setSuccess("Dars muvaffaqiyatli qo'shildi va /lessons sahifasiga chiqarildi!");
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
              Yangi Dars, Video Yechim yoki Rasm qo&apos;shish
            </h2>
            <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
              YouTube havola (Unlisted ham ishlaydi) yoki telefondan rasm
              yuklang — istalgan payt 1 tugma bilan o&apos;chirish mumkin.
            </p>
          </div>
          <Link
            href="/lessons"
            className="inline-flex items-center gap-1 rounded-full border border-nova-navy/15 px-3.5 py-1.5 text-xs font-bold text-nova-navy dark:border-white/15 dark:text-white"
          >
            Darslar sahifasi
            <ExternalLink className="h-3 w-3" />
          </Link>
        </div>

        {error && (
          <div className="rounded-xl border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-200">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Sarlavha
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: 6-sinf 1-variant 15-masala video yechimi"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Fan
            </label>
            <select
              value={subjectSlug}
              onChange={(e) => setSubjectSlug(e.target.value as SubjectSlug)}
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="mathematics">Matematika</option>
              <option value="physics">Fizika</option>
              <option value="english">Ingliz tili</option>
              <option value="programming">Dasturlash</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Turi
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as LessonItem["category"])
              }
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
            >
              <option value="Video yechim">Video yechim</option>
              <option value="Video dars">Video dars</option>
              <option value="Konspekt / Rasm">Konspekt / Rasm</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              Sinflar
            </label>
            <input
              type="text"
              value={gradeCategory}
              onChange={(e) => setGradeCategory(e.target.value)}
              placeholder="6-sinf"
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="sm:col-span-3">
            <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
              YouTube video havolasi (ixtiyoriy)
            </label>
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="https://youtu.be/... yoki https://youtube.com/watch?v=..."
              className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
        </div>

        {/* Image Upload */}
        <div className="space-y-2 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nova-navy dark:text-white">
              <ImageIcon className="h-4 w-4 text-nova-blue dark:text-nova-gold" />
              Rasm / Chizma / Konspekt yuklash (ixtiyoriy, 5 MB gacha)
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-nova-navy px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-nova-blue dark:bg-nova-gold dark:text-nova-navy">
              <Upload className="h-3.5 w-3.5" />
              {uploading ? "Yuklanmoqda..." : "Rasm tanlash"}
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                disabled={uploading}
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
          </div>

          {imageUrl && (
            <div className="relative mt-2 inline-block overflow-hidden rounded-xl border border-nova-navy/15 bg-white p-1 dark:border-white/15 dark:bg-[#0B1324]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Yuklangan rasm"
                className="max-h-40 rounded-lg object-contain"
              />
              <button
                type="button"
                onClick={() => void handleRemoveUploadedImage()}
                className="absolute right-2 top-2 rounded-full bg-red-600 p-1 text-white shadow hover:bg-red-700"
                title="Rasmni olib tashlash"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
            Qisqa tavsif yoki yechim izohi (ixtiyoriy)
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Dars mazmuni, formula yoki eslatmalar..."
            className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white shadow-academic transition hover:bg-nova-navy disabled:opacity-50 dark:bg-nova-gold dark:text-nova-navy"
        >
          <CheckCircle2 className="h-4 w-4" />
          {saving ? "Saqlanmoqda..." : "Darsni saytga chiqarish"}
        </button>
      </form>

      {/* Published Lessons List with 1-Tap Delete */}
      <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
        <div className="flex items-center gap-2">
          <PlayCircle className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
          <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
            Joylangan darslar va materiallar ({lessons.length})
          </h3>
        </div>

        {lessons.length === 0 ? (
          <p className="mt-2 text-xs text-nova-navy/60 dark:text-white/60">
            Hali birorta dars yoki video yechim qo&apos;shilmagan.
          </p>
        ) : (
          <div className="mt-4 space-y-2.5">
            {lessons.map((l) => (
              <div
                key={l.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
              >
                <div className="min-w-0 space-y-1">
                  <p className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
                    {l.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-nova-navy/65 dark:text-white/65">
                    <span>{SUBJECT_LABELS[l.subjectSlug]}</span>
                    <span>·</span>
                    <span>{l.category}</span>
                    <span>·</span>
                    <span>{l.gradeCategory}</span>
                    {l.videoUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                        <Video className="h-3 w-3" />
                        Video
                      </span>
                    )}
                    {l.imageUrl && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                        <ImageIcon className="h-3 w-3" />
                        Rasm
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (
                      window.confirm(
                        `"${l.title}" darsini (va uning rasmini) butunlay o'chirasizmi?`
                      )
                    ) {
                      void deleteLesson(l.id);
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-red-200 bg-red-50 px-3.5 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-100 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  O&apos;chirish
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
