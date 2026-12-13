"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FlaskConical,
  Lock,
  Plus,
  Send,
  ShieldCheck,
  User,
  X,
  XCircle,
} from "lucide-react";
import {
  useAuth,
  type ResearchProjectItem,
} from "@/lib/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const CATEGORIES: (ResearchProjectItem["category"] | "Barchasi")[] = [
  "Barchasi",
  "Ilmiy loyiha",
  "Maqola",
  "IT & AI",
  "Taqdimot",
];

const SUBJECT_NAMES: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function ResearchClient() {
  const { user, researchProjects, submitResearchProject } = useAuth();

  const [selectedCategory, setSelectedCategory] = useState<
    ResearchProjectItem["category"] | "Barchasi"
  >("Barchasi");
  const [activeItem, setActiveItem] = useState<ResearchProjectItem | null>(
    null
  );
  const [showSubmitForm, setShowSubmitForm] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] =
    useState<ResearchProjectItem["category"]>("Ilmiy loyiha");
  const [subjectSlug, setSubjectSlug] = useState<SubjectSlug>("mathematics");
  const [summary, setSummary] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  const approvedProjects = useMemo(() => {
    const onlyApproved = researchProjects.filter(
      (item) => item.status === "approved"
    );
    if (selectedCategory === "Barchasi") return onlyApproved;
    return onlyApproved.filter((item) => item.category === selectedCategory);
  }, [researchProjects, selectedCategory]);

  const mySubmissions = useMemo(() => {
    if (!user) return [];
    return researchProjects.filter((item) => item.authorId === user.id);
  }, [researchProjects, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSubmitting(true);
    const res = await submitResearchProject({
      title,
      category,
      subjectSlug,
      summary,
      linkUrl: linkUrl || null,
      publishDirectly: false,
    });
    setSubmitting(false);

    if (!res.ok) {
      setFeedback({ ok: false, msg: res.error || "Xatolik yuz berdi." });
      return;
    }

    setTitle("");
    setSummary("");
    setLinkUrl("");
    setShowSubmitForm(false);
    setFeedback({
      ok: true,
      msg: "Loyihangiz yuborildi! Admin tekshirib tasdiqlagach, shu sahifada e'lon qilinadi.",
    });
  };

  return (
    <div className="nova-container py-8 sm:py-12">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-nova-navy via-[#13294B] to-[#1A3A6C] p-6 text-white shadow-xl sm:p-9">
        <div className="relative z-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <Badge variant="gold">
              <FlaskConical className="mr-1.5 h-3.5 w-3.5" />
              NOVA TADQIQOTLAR
            </Badge>
            <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
              Ilmiy Loyihalar va Maqolalar
            </h1>
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              O&apos;quvchilarning matematika, fizika, dasturlash va ingliz tili
              bo&apos;yicha ilmiy ishlari, taqdimotlari hamda amaliy loyihalari
              arxivi. Barcha ishlar{" "}
              <strong className="text-nova-gold">Admin tekshiruvidan</strong>{" "}
              keyin e&apos;lon qilinadi.
            </p>
          </div>

          <div className="shrink-0">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setFeedback(null);
                  setShowSubmitForm((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 rounded-2xl bg-nova-gold px-5 py-3 text-sm font-extrabold text-nova-navy shadow-md transition hover:bg-nova-gold/90"
              >
                <Plus className="h-4 w-4" />
                {showSubmitForm ? "Yopish" : "Loyiha yuborish"}
              </button>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-5 py-3 text-sm font-bold text-white backdrop-blur hover:bg-white/25"
              >
                <Lock className="h-4 w-4" />
                Loyiha yuborish uchun kiring
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-5 flex items-center gap-2.5 rounded-2xl p-4 text-sm font-semibold ${
            feedback.ok
              ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300"
              : "bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300"
          }`}
        >
          {feedback.ok ? (
            <CheckCircle2 className="h-5 w-5 shrink-0" />
          ) : (
            <XCircle className="h-5 w-5 shrink-0" />
          )}
          <span>{feedback.msg}</span>
        </div>
      )}

      {/* Student Submission Form */}
      {showSubmitForm && user && (
        <form
          onSubmit={handleSubmit}
          className="mt-6 rounded-3xl border border-nova-blue/20 bg-white p-5 shadow-md dark:border-nova-gold/25 dark:bg-[#101B32] sm:p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display text-lg font-extrabold text-nova-navy dark:text-white">
                Yangi ilmiy loyiha yuborish
              </h2>
              <p className="mt-0.5 text-xs text-nova-navy/60 dark:text-white/60">
                Yuborilgan loyiha avval Admin tekshiruviga tushadi, rasm esa
                faqat Admin tomonidan tasdiqlanganda qo&apos;shiladi.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowSubmitForm(false)}
              className="rounded-xl p-1.5 text-nova-navy/50 hover:bg-nova-navy/5 dark:text-white/50"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                Loyiha yoki maqola nomi *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Masalan: Quyosh panellari samaradorligini hisoblash"
                className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
                  Turkum
                </label>
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(
                      e.target.value as ResearchProjectItem["category"]
                    )
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-white px-3 py-2.5 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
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
                  onChange={(e) =>
                    setSubjectSlug(e.target.value as SubjectSlug)
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-white px-3 py-2.5 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#101B32] dark:text-white"
                >
                  <option value="mathematics">Matematika</option>
                  <option value="physics">Fizika</option>
                  <option value="english">Ingliz tili</option>
                  <option value="programming">Dasturlash</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Qisqacha mazmuni va natijalar *
            </label>
            <textarea
              required
              rows={4}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Loyihangiz nima haqida, qanday tajriba yoki yechim qildingiz?"
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="mt-4">
            <label className="mb-1 block text-xs font-bold text-nova-navy/70 dark:text-white/70">
              Fayl yoki loyiha havolasi (ixtiyoriy — Google Docs, PDF, GitHub,
              YouTube)
            </label>
            <input
              type="url"
              value={linkUrl}
              onChange={(e) => setLinkUrl(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-xl border border-nova-navy/15 bg-white px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-4 inline-flex items-center gap-2 rounded-2xl bg-nova-blue px-5 py-2.5 text-sm font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
          >
            <Send className="h-4 w-4" />
            {submitting ? "Yuborilmoqda..." : "Admin tekshiruviga yuborish"}
          </button>
        </form>
      )}

      {/* My Pending/Rejected Submissions */}
      {mySubmissions.length > 0 && (
        <div className="mt-6 rounded-2xl border border-nova-navy/10 bg-nova-navy/[0.02] p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-nova-navy/60 dark:text-white/60">
            Mening yuborgan loyihalarim ({mySubmissions.length})
          </h3>
          <div className="mt-2.5 space-y-2">
            {mySubmissions.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-3.5 py-2.5 text-xs dark:bg-[#101B32]"
              >
                <span className="font-bold text-nova-navy dark:text-white">
                  {item.title}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                    item.status === "approved"
                      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                      : item.status === "rejected"
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300"
                        : "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                  }`}
                >
                  {item.status === "approved" ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" /> Tasdiqlangan
                    </>
                  ) : item.status === "rejected" ? (
                    <>
                      <XCircle className="h-3.5 w-3.5" /> Rad etilgan
                    </>
                  ) : (
                    <>
                      <Clock className="h-3.5 w-3.5" /> Admin tekshiruvida
                    </>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="mt-6 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
              selectedCategory === cat
                ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                : "border border-nova-navy/15 bg-white text-nova-navy/80 hover:border-nova-blue/40 dark:border-white/15 dark:bg-white/5 dark:text-white/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Approved Projects Grid */}
      {approvedProjects.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-nova-navy/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#101B32]">
          <ShieldCheck className="mx-auto h-10 w-10 text-nova-blue/50 dark:text-nova-gold/60" />
          <h2 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
            Hozircha tasdiqlangan ilmiy loyihalar yo&apos;q
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
            Birinchi bo&apos;lib o&apos;z ilmiy maqolangiz yoki loyihangizni
            yuboring — Admin tekshirib tasdiqlagach, shu yerda barcha
            o&apos;quvchilarga ko&apos;rinadi.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {approvedProjects.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-nova-navy/10 bg-white shadow-sm transition-all hover:shadow-md dark:border-white/10 dark:bg-[#101B32]"
            >
              {item.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-44 w-full object-cover"
                />
              )}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="gold">{item.category}</Badge>
                    <Badge variant="blue">
                      {SUBJECT_NAMES[item.subjectSlug] || item.subjectSlug}
                    </Badge>
                  </div>

                  <h2 className="mt-3 font-display text-lg font-extrabold text-nova-navy dark:text-white">
                    {item.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-nova-navy/75 dark:text-white/75">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-nova-navy/10 pt-3.5 text-xs dark:border-white/10">
                  <div className="inline-flex items-center gap-1.5 font-semibold text-nova-navy/70 dark:text-white/70">
                    <User className="h-3.5 w-3.5" />
                    <span>
                      {item.authorName}
                      {item.authorGrade ? ` · ${item.authorGrade}-sinf` : ""}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex items-center gap-1 font-bold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    Batafsil
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl dark:bg-[#101B32]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="gold">{activeItem.category}</Badge>
                <Badge variant="blue">
                  {SUBJECT_NAMES[activeItem.subjectSlug]}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="rounded-xl p-1.5 text-nova-navy/60 hover:bg-nova-navy/5 dark:text-white/60"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h2 className="mt-3 font-display text-xl font-extrabold text-nova-navy dark:text-white">
              {activeItem.title}
            </h2>

            <p className="mt-1 text-xs font-semibold text-nova-navy/60 dark:text-white/60">
              Muallif: {activeItem.authorName}
              {activeItem.authorGrade ? ` (${activeItem.authorGrade}-sinf)` : ""}{" "}
              · {activeItem.createdAt}
            </p>

            {activeItem.imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                className="mt-4 max-h-72 w-full rounded-2xl object-cover"
              />
            )}

            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-nova-navy/85 dark:text-white/85">
              {activeItem.summary}
            </p>

            {activeItem.linkUrl && (
              <a
                href={activeItem.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 rounded-2xl bg-nova-blue px-5 py-2.5 text-xs font-bold text-white hover:bg-nova-blue/90 dark:bg-nova-gold dark:text-nova-navy"
              >
                Loyiha / Hujjatni ochish
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
