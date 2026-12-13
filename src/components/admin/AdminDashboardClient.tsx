"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  Calendar,
  Check,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileUp,
  FlaskConical,
  LogOut,
  MessageSquare,
  PlayCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  useAuth,
  type AnnouncementItem,
  type CertificateItem,
  type LiveOlympiadItem,
  type CalendarItem,
} from "@/lib/auth/AuthProvider";
import { downloadNovaCertificatePdf } from "@/lib/certificates/generateCertificatePdf";
import { Badge } from "@/components/ui/Badge";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { AdminSatExamsTab } from "@/components/admin/AdminSatExamsTab";
import { AdminLessonsTab } from "@/components/admin/AdminLessonsTab";
import { AdminChallengesTab } from "@/components/admin/AdminChallengesTab";
import { AdminResearchTab } from "@/components/admin/AdminResearchTab";
import { AdminTeamTab } from "@/components/admin/AdminTeamTab";
import { AdminStaffChatTab } from "@/components/admin/AdminStaffChatTab";
import { canAccessAdminTab, isStaffRole, ROLE_LABELS, type AdminTabKey } from "@/lib/auth/roles";
import type { SubjectSlug } from "@/types";

type AdminTab = AdminTabKey;

const SUBJECT_NAMES: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function AdminDashboardClient() {
  const router = useRouter();
  const {
    user,
    loading,
    isLiveBackend,
    profiles,
    olympiads,
    satExams,
    lessons,
    challenges,
    researchProjects,
    staffMessages,
    applications,
    announcements,
    certificates,
    signInDemo,
    signOut,
    reviewMembershipApplication,
    publishAnnouncement,
    deleteAnnouncement,
    issueCertificate,
    deleteCertificate,
    calendarItems,
    createOlympiad,
    deleteOlympiad,
    createCalendarItem,
    deleteCalendarItem,
  } = useAuth();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [botSetupMsg, setBotSetupMsg] = useState<string | null>(null);
  const [botSetupBusy, setBotSetupBusy] = useState(false);

  // Announcement state
  const [annTitle, setAnnTitle] = useState("");
  const [annCategory, setAnnCategory] =
    useState<AnnouncementItem["category"]>("Olympiad");
  const [annBody, setAnnBody] = useState("");

  // Olympiad creation state
  const [olyTitle, setOlyTitle] = useState("");
  const [olySubject, setOlySubject] = useState<SubjectSlug>("mathematics");
  const [olyGrade, setOlyGrade] = useState("5–11");
  const [olySchedule, setOlySchedule] = useState("");
  const [olyDeadline, setOlyDeadline] = useState("");
  const [olyFormat, setOlyFormat] = useState("Yozma bosqich (90 daqiqa)");
  const [olyDesc, setOlyDesc] = useState("");
  const [olyStatus, setOlyStatus] =
    useState<LiveOlympiadItem["status"]>("Ochiq");
  const [olySubmitting, setOlySubmitting] = useState(false);
  const [olyError, setOlyError] = useState<string | null>(null);
  const [olySuccess, setOlySuccess] = useState<string | null>(null);

  // Calendar creation state
  const [calTitle, setCalTitle] = useState("");
  const [calCategory, setCalCategory] =
    useState<CalendarItem["category"]>("Imtihon");
  const [calDate, setCalDate] = useState("");
  const [calDeadline, setCalDeadline] = useState("");
  const [calLink, setCalLink] = useState("");
  const [calNote, setCalNote] = useState("");
  const [calSubmitting, setCalSubmitting] = useState(false);
  const [calError, setCalError] = useState<string | null>(null);
  const [calSuccess, setCalSuccess] = useState<string | null>(null);

  // Certificate form state
  const [selectedUserId, setSelectedUserId] = useState("");
  const [certRecipientName, setCertRecipientName] = useState("");
  const [certTitle, setCertTitle] = useState("");
  const [certCategory, setCertCategory] =
    useState<CertificateItem["category"]>("Olympiad");
  const [certFile, setCertFile] = useState<File | null>(null);
  const [certSubmitting, setCertSubmitting] = useState(false);
  const [certError, setCertError] = useState<string | null>(null);
  const [certSuccess, setCertSuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (loading) {
    return (
      <div className="nova-container py-16">
        <div className="h-44 animate-pulse rounded-3xl bg-nova-navy/10 dark:bg-white/10" />
      </div>
    );
  }

  if (!user || !isStaffRole(user.role)) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
              NOVA Admin Panel
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Bu bo&apos;lim faqat NOVA administratorlari uchun. Admin akkaunt
              bilan kiring.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Kirish
              </Link>
              {!isLiveBackend && (
                <button
                  type="button"
                  onClick={() => signInDemo("admin")}
                  className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Sparkles className="h-4 w-4 text-nova-gold" />
                  Sinov Admin
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const pendingApps = applications.filter((a) => a.status === "pending");

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annBody.trim()) return;
    await publishAnnouncement({
      title: annTitle,
      category: annCategory,
      body: annBody,
    });
    setAnnTitle("");
    setAnnBody("");
  };

  const handleCreateOlympiad = async (e: React.FormEvent) => {
    e.preventDefault();
    setOlyError(null);
    setOlySuccess(null);
    if (!olyTitle.trim() || !olySchedule.trim() || !olyDeadline.trim()) {
      setOlyError("Sarlavha, sana va oxirgi muddatni kiriting.");
      return;
    }
    setOlySubmitting(true);
    const res = await createOlympiad({
      title: olyTitle,
      subjectSlug: olySubject,
      gradeCategory: olyGrade,
      scheduleLabel: olySchedule,
      deadlineLabel: olyDeadline,
      formatLabel: olyFormat,
      description: olyDesc,
      status: olyStatus,
    });
    setOlySubmitting(false);
    if (!res.ok) {
      setOlyError(res.error || "Olimpiada qo'shishda xatolik yuz berdi.");
      return;
    }
    setOlyTitle("");
    setOlySchedule("");
    setOlyDeadline("");
    setOlyDesc("");
    setOlySuccess("Yangi olimpiada muvaffaqiyatli qo'shildi!");
  };

  const handleCreateCalendar = async (e: React.FormEvent) => {
    e.preventDefault();
    setCalError(null);
    setCalSuccess(null);
    if (!calTitle.trim() || !calDate) {
      setCalError("Nomi va o'tkazilish sanasini kiriting.");
      return;
    }
    setCalSubmitting(true);
    const res = await createCalendarItem({
      title: calTitle,
      category: calCategory,
      eventDate: calDate,
      deadlineDate: calDeadline || undefined,
      linkUrl: calLink || undefined,
      note: calNote,
    });
    setCalSubmitting(false);
    if (!res.ok) {
      setCalError(res.error || "Kalendarga qo'shishda xatolik yuz berdi.");
      return;
    }
    setCalTitle("");
    setCalDate("");
    setCalDeadline("");
    setCalLink("");
    setCalNote("");
    setCalSuccess("Yangi sana kalendarga qo'shildi!");
  };

  const handleSelectStudent = (profileId: string) => {
    setSelectedUserId(profileId);
    const match = profiles.find((p) => p.id === profileId);
    if (match) {
      setCertRecipientName(match.fullName);
    }
  };

  const handleIssueCertificate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCertError(null);
    setCertSuccess(null);

    const targetUserId = selectedUserId || user.id;
    const recipient = certRecipientName.trim();
    const title = certTitle.trim();

    if (!recipient || !title) {
      setCertError("O'quvchi ismi va sertifikat nomini kiriting.");
      return;
    }

    if (certFile && certFile.type !== "application/pdf") {
      setCertError("Faqat PDF (.pdf) fayl yuklash mumkin.");
      return;
    }

    setCertSubmitting(true);
    const res = await issueCertificate({
      userId: targetUserId,
      recipientName: recipient,
      title,
      category: certCategory,
      pdfFile: certFile,
    });
    setCertSubmitting(false);

    if (!res.ok) {
      setCertError(res.error || "Sertifikat berishda xatolik yuz berdi.");
      return;
    }

    setCertTitle("");
    setCertFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setCertSuccess(`${recipient} uchun sertifikat muvaffaqiyatli yaratildi!`);
  };

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/dashboard-banner.webp"
            alt="NOVA Admin banneri"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/95 via-[#0B1324]/72 to-[#0B1324]/25"
          />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Panel
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 font-mono text-[11px] text-white/80">
                  <Database className="h-3 w-3 text-nova-gold" />
                  {isLiveBackend ? "Supabase Ulangan" : "Sinov Rejimi"}
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                NOVA Boshqaruv Markazi
              </h1>
              <p className="mt-1 text-xs text-white/70">
                Olimpiada qo&apos;shish, arizalarni tasdiqlash, PDF sertifikat
                berish va e&apos;lon chiqarish.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/dashboard"
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                O&apos;quvchi ko&apos;rinishi
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  router.push("/");
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Chiqish
              </button>
            </div>
          </div>
        </div>

        {/* 5 Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            {
              id: "overview" as const,
              label: `Umumiy (${ROLE_LABELS[user.role]})`,
              icon: Sparkles,
            },
            {
              id: "staff_chat" as const,
              label: `Jamoa Chati (${staffMessages.length})`,
              icon: MessageSquare,
            },
            {
              id: "team" as const,
              label: `Jamoa & Rollar (${profiles.filter((p) => isStaffRole(p.role)).length})`,
              icon: Users,
            },
            {
              id: "olympiads" as const,
              label: `Olimpiadalar (${olympiads.length})`,
              icon: Trophy,
            },
            {
              id: "exams" as const,
              label: `Onlayn Testlar (${satExams.length})`,
              icon: ShieldCheck,
            },
            {
              id: "lessons" as const,
              label: `Darslar & Video (${lessons.length})`,
              icon: PlayCircle,
            },
            {
              id: "challenges" as const,
              label: `Challenge (${challenges.length})`,
              icon: Target,
            },
            {
              id: "research" as const,
              label: `Tadqiqotlar (${researchProjects.length})`,
              icon: FlaskConical,
            },
            {
              id: "calendar" as const,
              label: `Kalendar (${calendarItems.length})`,
              icon: Calendar,
            },
            {
              id: "memberships" as const,
              label: `Arizalar (${pendingApps.length})`,
              icon: Users,
            },
            {
              id: "certificates" as const,
              label: `Sertifikatlar (${certificates.length})`,
              icon: Award,
            },
            {
              id: "announcements" as const,
              label: `E'lonlar (${announcements.length})`,
              icon: Bell,
            },
          ].filter((item) => canAccessAdminTab(user.role, item.id)).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                    : "border border-nova-navy/10 bg-white text-nova-navy/75 hover:border-nova-blue/40 dark:border-white/12 dark:bg-[#101B32] dark:text-white/80"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* SAT EXAMS */}
        {tab === "exams" && <AdminSatExamsTab />}
        {tab === "lessons" && <AdminLessonsTab />}
        {tab === "challenges" && <AdminChallengesTab />}
        {tab === "research" && canAccessAdminTab(user.role, "research") && <AdminResearchTab />}
        {tab === "staff_chat" && canAccessAdminTab(user.role, "staff_chat") && <AdminStaffChatTab />}
        {tab === "team" && canAccessAdminTab(user.role, "team") && <AdminTeamTab />}

        {/* OVERVIEW */}
        {tab === "overview" && user.role === "admin" && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-blue/20 bg-nova-blue/[0.04] p-4 dark:border-nova-gold/25 dark:bg-nova-gold/10">
            <div>
              <div className="font-display text-sm font-extrabold text-nova-navy dark:text-white">
                Telegram Bot (@nova_olympiad_bot)
              </div>
              <p className="mt-0.5 text-xs text-nova-navy/70 dark:text-white/70">
                {botSetupMsg ||
                  "Vercel'da TELEGRAM_BOT_TOKEN saqlangach, shu tugmani 1 marta bosing — bot ulanadi."}
              </p>
            </div>
            <button
              type="button"
              disabled={botSetupBusy}
              onClick={async () => {
                setBotSetupBusy(true);
                setBotSetupMsg("Ulanmoqda...");
                try {
                  const res = await fetch("/api/telegram/setup");
                  const data = await res.json();
                  if (data?.ok) {
                    setBotSetupMsg(
                      "✅ @nova_olympiad_bot muvaffaqiyatli ulandi! Endi Telegram'da /start bosing."
                    );
                  } else {
                    setBotSetupMsg(
                      `❌ Xatolik: ${data?.error || data?.webhook?.description || "Tokenni tekshiring"}`
                    );
                  }
                } catch {
                  setBotSetupMsg("❌ Tarmoq xatosi yuz berdi.");
                } finally {
                  setBotSetupBusy(false);
                }
              }}
              className="rounded-xl bg-nova-blue px-4 py-2 text-xs font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
            >
              {botSetupBusy ? "Ulanmoqda..." : "Botni ulash"}
            </button>
          </div>
        )}

        {tab === "overview" && (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Faol olimpiadalar",
                value: olympiads.length,
                icon: Trophy,
                tone: "text-nova-blue dark:text-nova-gold",
                target: "olympiads" as const,
              },
              {
                label: "Kutilayotgan arizalar",
                value: pendingApps.length,
                icon: Users,
                tone: "text-amber-600 dark:text-amber-300",
                target: "memberships" as const,
              },
              {
                label: "Berilgan sertifikatlar",
                value: certificates.length,
                icon: Award,
                tone: "text-emerald-600 dark:text-emerald-300",
                target: "certificates" as const,
              },
              {
                label: "E'lonlar",
                value: announcements.length,
                icon: Bell,
                tone: "text-purple-600 dark:text-purple-300",
                target: "announcements" as const,
              },
            ].map((kpi) => {
              const Icon = kpi.icon;
              return (
                <button
                  key={kpi.label}
                  type="button"
                  onClick={() => { if (canAccessAdminTab(user.role, kpi.target)) setTab(kpi.target); }}
                  className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 text-left shadow-academic transition hover:-translate-y-0.5 hover:border-nova-blue/35 dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                      {kpi.label}
                    </span>
                    <Icon className={`h-5 w-5 ${kpi.tone}`} />
                  </div>
                  <p className="mt-3 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
                    {kpi.value}
                  </p>
                </button>
              );
            })}
          </div>
        )}

        {/* OLYMPIADS MANAGER (NEW!) */}
        {tab === "olympiads" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateOlympiad}
              className="space-y-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-5"
            >
              <div>
                <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                  Yangi olimpiada qo&apos;shish
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Qo&apos;shilgan olimpiada darhol Bosh sahifa va Olimpiadalar
                  bo&apos;limida ko&apos;rinadi.
                </p>
              </div>

              {olyError && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
                  {olyError}
                </div>
              )}

              {olySuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{olySuccess}</span>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Olimpiada nomi
                </label>
                <input
                  type="text"
                  required
                  value={olyTitle}
                  onChange={(e) => setOlyTitle(e.target.value)}
                  placeholder="Masalan: NOVA Bahorgi Matematika Olimpiadasi"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Fan
                  </label>
                  <select
                    value={olySubject}
                    onChange={(e) =>
                      setOlySubject(e.target.value as SubjectSlug)
                    }
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                  >
                    <option value="mathematics">Matematika</option>
                    <option value="physics">Fizika</option>
                    <option value="english">Ingliz tili</option>
                    <option value="programming">Dasturlash</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Sinflar
                  </label>
                  <select
                    value={olyGrade}
                    onChange={(e) => setOlyGrade(e.target.value)}
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                  >
                    <option value="5–6">5–6-sinf</option>
                    <option value="7–8">7–8-sinf</option>
                    <option value="9–11">9–11-sinf</option>
                    <option value="5–11">5–11-sinf (Barchasi)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    O&apos;tkazilish sanasi
                  </label>
                  <input
                    type="text"
                    required
                    value={olySchedule}
                    onChange={(e) => setOlySchedule(e.target.value)}
                    placeholder="Masalan: 20-dekabr, 14:00"
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Ro&apos;yxat tugashi
                  </label>
                  <input
                    type="text"
                    required
                    value={olyDeadline}
                    onChange={(e) => setOlyDeadline(e.target.value)}
                    placeholder="Masalan: 18-dekabrgacha"
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Format
                  </label>
                  <input
                    type="text"
                    value={olyFormat}
                    onChange={(e) => setOlyFormat(e.target.value)}
                    placeholder="Yozma (90 daqiqa)"
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Holati
                  </label>
                  <select
                    value={olyStatus}
                    onChange={(e) =>
                      setOlyStatus(e.target.value as LiveOlympiadItem["status"])
                    }
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                  >
                    <option value="Ochiq">Ochiq</option>
                    <option value="Tayyorlanmoqda">Tayyorlanmoqda</option>
                    <option value="Yakunlangan">Yakunlangan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Qisqacha izoh
                </label>
                <textarea
                  rows={3}
                  value={olyDesc}
                  onChange={(e) => setOlyDesc(e.target.value)}
                  placeholder="Olimpiada qoidalari, xona raqami yoki mukofotlar haqida..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={olySubmitting}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
              >
                <Plus className="h-4 w-4" />
                {olySubmitting ? "Qo'shilmoqda..." : "Olimpiada qo'shish"}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {olympiads.length === 0 ? (
                <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                  <Trophy className="mx-auto h-8 w-8 text-nova-gold" />
                  <p className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                    Hozircha olimpiada yo&apos;q
                  </p>
                  <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                    Chap tomondagi forma orqali birinchi olimpiadangizni
                    qo&apos;shing.
                  </p>
                </div>
              ) : (
                olympiads.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                  >
                    <div className="flex items-start gap-3">
                      <SubjectSticker subject={item.subjectSlug} size="sm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="blue">
                            {SUBJECT_NAMES[item.subjectSlug]}
                          </Badge>
                          <Badge variant="gold">{item.status}</Badge>
                          <span className="text-xs text-nova-navy/55 dark:text-white/55">
                            {item.gradeCategory}-sinf
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-nova-navy dark:text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-nova-navy/65 dark:text-white/65">
                          Sana: <strong>{item.scheduleLabel}</strong> • Muddat:{" "}
                          <strong>{item.deadlineLabel}</strong>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteOlympiad(item.id)}
                      aria-label="O'chirish"
                      className="rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* CALENDAR MANAGER */}
        {tab === "calendar" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleCreateCalendar}
              className="space-y-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-5"
            >
              <div>
                <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                  Kalendarga sana qo&apos;shish
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Milliy Sertifikat, SAT, IELTS yoki olimpiada sanalarini
                  kiriting — tizim qancha kun qolganini avtomatik hisoblaydi.
                </p>
              </div>

              {calError && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
                  {calError}
                </div>
              )}

              {calSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{calSuccess}</span>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Imtihon yoki tanlov nomi
                </label>
                <input
                  type="text"
                  required
                  value={calTitle}
                  onChange={(e) => setCalTitle(e.target.value)}
                  placeholder="Masalan: SAT March 2027 yoki Milliy Sertifikat (Tarix)"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Turi
                </label>
                <select
                  value={calCategory}
                  onChange={(e) =>
                    setCalCategory(e.target.value as CalendarItem["category"])
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="Imtihon">Imtihon (SAT / IELTS / Milliy)</option>
                  <option value="Olimpiada">Olimpiada</option>
                  <option value="Xalqaro tanlov">Xalqaro tanlov</option>
                  <option value="NOVA tadbiri">NOVA tadbiri</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    O&apos;tkazilish sanasi
                  </label>
                  <input
                    type="date"
                    required
                    value={calDate}
                    onChange={(e) => setCalDate(e.target.value)}
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                    Ro&apos;yxat oxirgi kuni (ixtiyoriy)
                  </label>
                  <input
                    type="date"
                    value={calDeadline}
                    onChange={(e) => setCalDeadline(e.target.value)}
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Rasmiy havola (ixtiyoriy)
                </label>
                <input
                  type="url"
                  value={calLink}
                  onChange={(e) => setCalLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Qisqacha izoh
                </label>
                <textarea
                  rows={3}
                  value={calNote}
                  onChange={(e) => setCalNote(e.target.value)}
                  placeholder="Kimlar qatnasha oladi, nima kerak..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={calSubmitting}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
              >
                <Calendar className="h-4 w-4" />
                {calSubmitting ? "Qo'shilmoqda..." : "Kalendarga qo'shish"}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {calendarItems.length === 0 ? (
                <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                  <Calendar className="mx-auto h-8 w-8 text-nova-gold" />
                  <p className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                    Hozircha sanalar kiritilmagan
                  </p>
                </div>
              ) : (
                calendarItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="gold">{item.category}</Badge>
                        <span className="font-mono text-xs font-bold text-nova-blue dark:text-nova-gold">
                          {item.eventDate}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-nova-navy dark:text-white">
                        {item.title}
                      </h3>
                      {item.note && (
                        <p className="mt-1 text-xs text-nova-navy/70 dark:text-white/70">
                          {item.note}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteCalendarItem(item.id)}
                      aria-label="O'chirish"
                      className="rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* MEMBERSHIP QUEUE */}
        {tab === "memberships" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              A&apos;zolik arizalari
            </h2>
            {applications.length === 0 ? (
              <p className="mt-4 text-sm text-nova-navy/65 dark:text-white/65">
                Hozircha yangi arizalar yo&apos;q.
              </p>
            ) : (
              <div className="mt-6 space-y-4">
                {applications.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-5 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <SubjectSticker subject={app.primarySubject} size="md" />
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-bold text-nova-navy dark:text-white">
                              {app.fullName}
                            </h3>
                            <Badge variant="blue">{app.grade}-sinf</Badge>
                            <Badge
                              variant={
                                app.status === "approved"
                                  ? "success"
                                  : app.status === "rejected"
                                  ? "neutral"
                                  : "gold"
                              }
                            >
                              {app.status === "approved"
                                ? "Tasdiqlangan"
                                : app.status === "rejected"
                                ? "Rad etilgan"
                                : "Kutilmoqda"}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm text-nova-navy/75 dark:text-white/75">
                            {app.motivation}
                          </p>
                          <p className="mt-1 text-xs text-nova-navy/50 dark:text-white/50">
                            Topshirilgan: {app.submittedAt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            reviewMembershipApplication(app.id, "approved")
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Tasdiqlash
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            reviewMembershipApplication(app.id, "rejected")
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-white px-3.5 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:bg-transparent dark:text-red-300"
                        >
                          <X className="h-3.5 w-3.5" />
                          Rad etish
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERTIFICATES MANAGER */}
        {tab === "certificates" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleIssueCertificate}
              className="space-y-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-5"
            >
              <div>
                <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                  Sertifikat berish
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Avtomatik rasmiy NOVA PDF yaratiladi. Xohlasangiz o&apos;zingizning
                  tayyor PDF faylingizni ham yuklashingiz mumkin.
                </p>
              </div>

              {certError && (
                <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
                  {certError}
                </div>
              )}

              {certSuccess && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{certSuccess}</span>
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  O&apos;quvchini tanlang
                </label>
                <select
                  value={selectedUserId}
                  onChange={(e) => handleSelectStudent(e.target.value)}
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="">
                    {profiles.length > 0
                      ? "Ro'yxatdan tanlang..."
                      : "Joriy akkauntga biriktirish"}
                  </option>
                  {profiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} — {p.grade}-sinf ({p.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Sertifikat egasi (PDF da yoziladigan ism)
                </label>
                <input
                  type="text"
                  required
                  value={certRecipientName}
                  onChange={(e) => setCertRecipientName(e.target.value)}
                  placeholder="Masalan: Xafizullo Mavlanjonov"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Sertifikat nomi / O&apos;rin
                </label>
                <input
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="Masalan: 1-o'rin — NOVA Matematika Olimpiadasi"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Yo&apos;nalish
                </label>
                <select
                  value={certCategory}
                  onChange={(e) =>
                    setCertCategory(
                      e.target.value as CertificateItem["category"]
                    )
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="Olympiad">Olympiad</option>
                  <option value="Research">Research</option>
                  <option value="Membership">Membership</option>
                  <option value="Event">Event</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Tayyor PDF fayl yuklash (ixtiyoriy)
                </label>
                <div className="rounded-xl border border-dashed border-nova-navy/20 bg-[#F5F6FA] p-3.5 dark:border-white/15 dark:bg-white/[0.03]">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0] ?? null;
                      setCertFile(file);
                    }}
                    className="block w-full text-xs text-nova-navy/75 file:mr-3 file:rounded-full file:border-0 file:bg-nova-blue/10 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-nova-blue dark:text-white/75 dark:file:bg-nova-gold/15 dark:file:text-nova-gold"
                  />
                  {certFile ? (
                    <div className="mt-2 flex items-center justify-between gap-2 text-xs text-emerald-700 dark:text-emerald-300">
                      <span className="truncate font-medium">
                        <FileUp className="mr-1 inline h-3.5 w-3.5" />
                        {certFile.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setCertFile(null);
                          if (fileInputRef.current) {
                            fileInputRef.current.value = "";
                          }
                        }}
                        className="shrink-0 font-bold text-red-600 hover:underline dark:text-red-300"
                      >
                        O&apos;chirish
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-nova-navy/55 dark:text-white/55">
                      Bo&apos;sh qoldirsangiz, rasmiy NOVA PDF avtomatik
                      yaratiladi.
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={certSubmitting}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
              >
                <Award className="h-4 w-4" />
                {certSubmitting ? "Yaratilmoqda..." : "Sertifikat berish"}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {certificates.length === 0 ? (
                <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                  <Award className="mx-auto h-8 w-8 text-nova-gold" />
                  <p className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                    Hozircha sertifikatlar berilmagan
                  </p>
                </div>
              ) : (
                certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-3xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge variant="gold">{cert.category}</Badge>
                          <span className="font-mono text-[11px] font-semibold text-nova-blue dark:text-nova-gold">
                            {cert.verificationCode}
                          </span>
                          <span className="font-mono text-[11px] text-nova-navy/50 dark:text-white/50">
                            {cert.issuedDate}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-bold text-nova-navy dark:text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-nova-navy/75 dark:text-white/75">
                          Egasi: {cert.recipientName}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteCertificate(cert.id)}
                        aria-label="O'chirish"
                        className="shrink-0 rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => downloadNovaCertificatePdf(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                      >
                        <Download className="h-3.5 w-3.5" />
                        NOVA PDF
                      </button>

                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Yuklangan PDF
                        </a>
                      )}

                      <Link
                        href={`/verify?code=${encodeURIComponent(
                          cert.verificationCode
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-1.5 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/5 dark:text-white"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                        Tekshirish
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ANNOUNCEMENTS PUBLISHER */}
        {tab === "announcements" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <form
              onSubmit={handlePublish}
              className="space-y-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-5"
            >
              <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                Yangi e&apos;lon chiqarish
              </h2>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Sarlavha
                </label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="Masalan: Matematika olimpiadasi boshlandi!"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Bo&apos;lim
                </label>
                <select
                  value={annCategory}
                  onChange={(e) =>
                    setAnnCategory(
                      e.target.value as AnnouncementItem["category"]
                    )
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="Olympiad">Olimpiada</option>
                  <option value="Research">Ilmiy loyiha</option>
                  <option value="Events">Tadbir</option>
                  <option value="General">Umumiy</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Matn
                </label>
                <textarea
                  rows={4}
                  required
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  placeholder="O'quvchilar uchun batafsil xabar..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                <Plus className="h-4 w-4" />
                E&apos;lonni chiqarish
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {announcements.length === 0 ? (
                <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                  <Bell className="mx-auto h-8 w-8 text-nova-gold" />
                  <p className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                    Hozircha e&apos;lonlar yo&apos;q
                  </p>
                </div>
              ) : (
                announcements.map((ann) => (
                  <div
                    key={ann.id}
                    className="flex items-start justify-between gap-4 rounded-3xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="gold">{ann.category}</Badge>
                        <span className="font-mono text-xs text-nova-navy/50 dark:text-white/50">
                          {ann.createdAt}
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold text-nova-navy dark:text-white">
                        {ann.title}
                      </h3>
                      <p className="mt-1 text-sm text-nova-navy/70 dark:text-white/70">
                        {ann.body}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteAnnouncement(ann.id)}
                      aria-label="O'chirish"
                      className="rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
