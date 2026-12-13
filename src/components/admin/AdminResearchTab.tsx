"use client";

import React, { useState } from "react";
import {
  Check,
  Clock,
  ExternalLink,
  FlaskConical,
  ImagePlus,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import {
  useAuth,
  type ResearchProjectItem,
} from "@/lib/auth/AuthProvider";
import type { SubjectSlug } from "@/types";

const SUBJECT_NAMES: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function AdminResearchTab() {
  const {
    researchProjects,
    submitResearchProject,
    reviewResearchProject,
    deleteResearchProject,
    uploadMediaImage,
  } = useAuth();

  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<ResearchProjectItem["category"]>("Ilmiy loyiha");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [authorName, setAuthorName] = useState("");
  const [authorGrade, setAuthorGrade] = useState("10");
  const [summary, setSummary] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const pendingItems = researchProjects.filter((r) => r.status === "pending");
  const otherItems = researchProjects.filter((r) => r.status !== "pending");

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMsg(null);
    const res = await uploadMediaImage(file, "research");
    setUploading(false);
    if (res.ok && res.url) {
      setImageUrl(res.url);
    } else {
      setStatusMsg({ ok: false, text: res.error || "Rasmni yuklab bo'lmadi." });
    }
  };

  const handleDirectCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setSaving(true);
    const res = await submitResearchProject({
      title,
      category,
      subjectSlug,
      summary,
      linkUrl: linkUrl || null,
      imageUrl,
      authorName: authorName || undefined,
      authorGrade: authorGrade || undefined,
      publishDirectly: true,
    });
    setSaving(false);

    if (!res.ok) {
      setStatusMsg({ ok: false, text: res.error || "Xatolik yuz berdi." });
      return;
    }

    setTitle("");
    setAuthorName("");
    setSummary("");
    setLinkUrl("");
    setImageUrl(null);
    setStatusMsg({
      ok: true,
      text: "Tadqiqot loyihasi to'g'ridan-to'g'ri e'lon qilindi!",
    });
  };

  return (
    <div className="space-y-6">
      {/* Pending Queue */}
      <div className="rounded-3xl border border-amber-300/60 bg-amber-50/70 p-5 dark:border-amber-500/30 dark:bg-amber-500/10">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-amber-700 dark:text-amber-300" />
          <h2 className="font-display text-base font-extrabold text-amber-900 dark:text-amber-200">
            Tasdiqlashni kutayotgan loyihalar ({pendingItems.length})
          </h2>
        </div>

        {pendingItems.length === 0 ? (
          <p className="mt-2 text-xs text-amber-800/80 dark:text-amber-200/75">
            Hozircha tekshiruvda turgan o&apos;quvchi loyihasi yo&apos;q.
          </p>
        ) : (
          <div className="mt-3 space-y-3">
            {pendingItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-amber-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#101B32]"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
                        {item.title}
                      </span>
                      <span className="rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/20 dark:text-nova-gold">
                        {item.category} · {SUBJECT_NAMES[item.subjectSlug]}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                      {item.authorName} ({item.authorGrade}-sinf) ·{" "}
                      {item.createdAt}
                    </p>
                    <p className="mt-1 whitespace-pre-wrap text-xs text-nova-navy/80 dark:text-white/80">
                      {item.summary}
                    </p>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                      >
                        Havolani tekshirish <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => reviewResearchProject(item.id, "approved")}
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
                    >
                      <Check className="h-3.5 w-3.5" /> Tasdiqlash
                    </button>
                    <button
                      type="button"
                      onClick={() => reviewResearchProject(item.id, "rejected")}
                      className="inline-flex items-center gap-1 rounded-xl bg-amber-100 px-3 py-2 text-xs font-bold text-amber-800 hover:bg-amber-200 dark:bg-amber-500/20 dark:text-amber-200"
                    >
                      <X className="h-3.5 w-3.5" /> Rad etish
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteResearchProject(item.id)}
                      className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> O&apos;chirish
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin Direct Publish Form */}
      <form
        onSubmit={handleDirectCreate}
        className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32] sm:p-6"
      >
        <div className="flex items-center gap-2">
          <FlaskConical className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
          <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
            Admin nomidan tadqiqot qo&apos;shish
          </h2>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Sarlavha *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ilmiy loyiha yoki maqola nomi"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Turkum
              </label>
              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value as ResearchProjectItem["category"])
                }
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2.5 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
              >
                <option value="Ilmiy loyiha">Ilmiy loyiha</option>
                <option value="Maqola">Maqola</option>
                <option value="IT & AI">IT &amp; AI</option>
                <option value="Taqdimot">Taqdimot</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Fan
              </label>
              <select
                value={subjectSlug}
                onChange={(e) => setSubjectSlug(e.target.value as SubjectSlug)}
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2.5 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
              >
                <option value="mathematics">Matematika</option>
                <option value="physics">Fizika</option>
                <option value="english">Ingliz tili</option>
                <option value="programming">Dasturlash</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Muallif ismi (bo&apos;sh qolsa sizning ismingiz)
            </label>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Masalan: Xafizullo"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Sinfi
            </label>
            <input
              type="text"
              value={authorGrade}
              onChange={(e) => setAuthorGrade(e.target.value)}
              placeholder="10"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Havola (ixtiyoriy)
            </label>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
            Tavsif / Mazmun *
          </label>
          <textarea
            required
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Loyiha haqida qisqacha ma'lumot..."
            className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-nova-navy/25 px-4 py-2 text-xs font-bold text-nova-navy hover:border-nova-blue dark:border-white/25 dark:text-white">
            <ImagePlus className="h-4 w-4" />
            {uploading ? "Yuklanmoqda..." : "Muqova rasmi (faqat Admin)"}
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
          {imageUrl && (
            <div className="flex items-center gap-2 rounded-xl bg-nova-navy/[0.05] px-3 py-1.5 text-xs dark:bg-white/10">
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                Rasm yuklandi
              </span>
              <button
                type="button"
                onClick={() => setImageUrl(null)}
                className="text-rose-500"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        {statusMsg && (
          <p
            className={`mt-3 text-xs font-bold ${
              statusMsg.ok
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-rose-600 dark:text-rose-400"
            }`}
          >
            {statusMsg.text}
          </p>
        )}

        <button
          type="submit"
          disabled={saving || uploading}
          className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-nova-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
        >
          <Plus className="h-4 w-4" />
          {saving ? "Saqlanmoqda..." : "E'lon qilish"}
        </button>
      </form>

      {/* Published / Rejected List */}
      <div className="space-y-3">
        <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
          Barcha ko&apos;rib chiqilgan loyihalar ({otherItems.length})
        </h3>
        {otherItems.length === 0 ? (
          <p className="rounded-2xl border border-nova-navy/10 bg-white p-5 text-sm text-nova-navy/60 dark:border-white/10 dark:bg-[#101B32] dark:text-white/60">
            Hali tasdiqlangan loyiha yo&apos;q.
          </p>
        ) : (
          otherItems.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-white p-4 dark:border-white/10 dark:bg-[#101B32]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-nova-navy dark:text-white">
                    {item.title}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      item.status === "approved"
                        ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                        : "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                    }`}
                  >
                    {item.status === "approved" ? "Tasdiqlangan" : "Rad etilgan"}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
                  {item.authorName} ({item.authorGrade}-sinf) · {item.category}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {item.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => reviewResearchProject(item.id, "approved")}
                    className="rounded-xl bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                  >
                    Tasdiqlash
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => deleteResearchProject(item.id)}
                  className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" /> O&apos;chirish
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
