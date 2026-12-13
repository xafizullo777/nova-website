"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  CheckCircle2,
  Download,
  ExternalLink,
  LogOut,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Trophy,
  User,
  ArrowRight,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { downloadNovaCertificatePdf } from "@/lib/certificates/generateCertificatePdf";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

type DashTab =
  | "overview"
  | "olympiads"
  | "certificates"
  | "announcements"
  | "profile";

export function StudentDashboardClient() {
  const router = useRouter();
  const {
    user,
    loading,
    isLiveBackend,
    registrations,
    announcements,
    certificates,
    signInDemo,
    signOut,
    updateProfile,
    unregisterOlympiad,
  } = useAuth();

  const [tab, setTab] = useState<DashTab>("overview");
  const [editName, setEditName] = useState("");
  const [editGrade, setEditGrade] = useState("10");
  const [editSubject, setEditSubject] = useState<SubjectSlug>("mathematics");
  const [profileSaved, setProfileSaved] = useState(false);

  const openProfileTab = () => {
    if (user) {
      setEditName(user.fullName);
      setEditGrade(user.grade);
      setEditSubject(user.primarySubject);
    }
    setProfileSaved(false);
    setTab("profile");
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile({
      fullName: editName,
      grade: editGrade,
      primarySubject: editSubject,
    });
    setProfileSaved(true);
  };

  if (loading) {
    return (
      <div className="nova-container py-16">
        <div className="h-44 animate-pulse rounded-3xl bg-nova-navy/10 dark:bg-white/10" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="nova-airy-bg py-16 pb-24">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-nova-blue/10 text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
              <User className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
              O&apos;quvchi kabineti
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Yozilgan olimpiadalaringiz, e&apos;lonlar va rasmiy PDF
              sertifikatlaringizni ko&apos;rish uchun tizimga kiring.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Kirish
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                Ro&apos;yxatdan o&apos;tish
              </Link>
              {!isLiveBackend && (
                <button
                  type="button"
                  onClick={() => signInDemo("student")}
                  className="inline-flex items-center gap-2 rounded-full border border-nova-gold/40 bg-nova-gold/10 px-5 py-3 text-sm font-bold text-nova-navy dark:text-nova-gold"
                >
                  <Sparkles className="h-4 w-4" />
                  Sinov rejimi
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const myCertificates = isLiveBackend
    ? certificates.filter((c) => c.userId === user.id)
    : certificates;

  const membershipLabel =
    user.membershipStatus === "approved"
      ? "Tasdiqlangan a'zo"
      : user.membershipStatus === "pending"
      ? "Ko'rib chiqilmoqda"
      : user.membershipStatus === "rejected"
      ? "Qayta ariza berish"
      : "Oddiy akkaunt";

  const membershipVariant =
    user.membershipStatus === "approved"
      ? "success"
      : user.membershipStatus === "pending"
      ? "gold"
      : "blue";

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-[#0B1324] p-6 text-white shadow-academic-lg sm:p-8">
          <Image
            src="/images/dashboard-banner.webp"
            alt="NOVA Kabinet banneri"
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-right"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B1324]/92 via-[#0B1324]/70 to-[#0B1324]/20"
          />
          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <SubjectSticker subject={user.primarySubject} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-nova-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                    {user.role === "admin"
                      ? "Admin"
                      : user.role === "member"
                      ? "NOVA A'zosi"
                      : "O'quvchi"}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    {user.grade}-sinf
                  </span>
                </div>
                <h1 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Xush kelibsiz, {user.fullName}!
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {user.role === "admin" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-4 py-2 text-xs font-bold text-nova-navy transition hover:bg-nova-gold-soft"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin panel
                </Link>
              )}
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

        {/* Pill Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview" as const, label: "Asosiy", icon: Sparkles },
            {
              id: "olympiads" as const,
              label: `Olimpiadalarim (${registrations.length})`,
              icon: Trophy,
            },
            {
              id: "certificates" as const,
              label: `Sertifikatlarim (${myCertificates.length})`,
              icon: Award,
            },
            {
              id: "announcements" as const,
              label: `E'lonlar (${announcements.length})`,
              icon: Bell,
            },
            { id: "profile" as const, label: "Profil", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  item.id === "profile" ? openProfileTab() : setTab(item.id)
                }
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

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                    A&apos;zolik holati
                  </span>
                  <ShieldCheck className="h-5 w-5 text-nova-gold" />
                </div>
                <div className="mt-3">
                  <Badge variant={membershipVariant}>{membershipLabel}</Badge>
                </div>
                <Link
                  href="/membership"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                >
                  {user.membershipStatus === "not_applied"
                    ? "A'zolikka ariza berish"
                    : "Batafsil"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                    Yozilgan olimpiadalar
                  </span>
                  <Trophy className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
                </div>
                <p className="mt-2 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
                  {registrations.length}
                </p>
                <Link
                  href="/olympiads"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                >
                  Olimpiadalarni ko&apos;rish
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-nova-navy/60 dark:text-white/60">
                    Sertifikatlarim
                  </span>
                  <Award className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
                  {myCertificates.length}
                </p>
                <button
                  type="button"
                  onClick={() => setTab("certificates")}
                  className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                >
                  PDF yuklab olish
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                  Yozilgan olimpiadalarim
                </h2>
                <Link
                  href="/olympiads"
                  className="text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                >
                  + Yangisiga yozilish
                </Link>
              </div>

              {registrations.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-6 text-center dark:border-white/15 dark:bg-white/[0.03]">
                  <p className="text-sm font-semibold text-nova-navy dark:text-white">
                    Hali olimpiadaga yozilmagansiz
                  </p>
                  <Link
                    href="/olympiads"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                  >
                    Olimpiadalarga o&apos;tish
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {registrations.map((reg) => (
                    <div
                      key={reg.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <SubjectSticker subject={reg.subjectSlug} size="sm" />
                        <div>
                          <p className="text-sm font-bold text-nova-navy dark:text-white">
                            {reg.olympiadTitle}
                          </p>
                          <p className="text-xs text-nova-navy/60 dark:text-white/60">
                            {reg.gradeCategory}-sinf • {reg.registeredAt}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => unregisterOlympiad(reg.olympiadId)}
                        aria-label="Bekor qilish"
                        className="rounded-lg p-2 text-nova-navy/45 transition hover:bg-red-50 hover:text-red-600 dark:text-white/45"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* OLYMPIADS */}
        {tab === "olympiads" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                Yozilgan olimpiadalarim
              </h2>
              <Link
                href="/olympiads"
                className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Barcha olimpiadalar
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {registrations.length === 0 ? (
              <p className="mt-6 text-sm text-nova-navy/65 dark:text-white/65">
                Hali hech qaysi olimpiadaga yozilmagansiz.
              </p>
            ) : (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {registrations.map((reg) => (
                  <div
                    key={reg.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-3">
                      <SubjectSticker subject={reg.subjectSlug} size="md" />
                      <div>
                        <p className="text-sm font-bold text-nova-navy dark:text-white">
                          {reg.olympiadTitle}
                        </p>
                        <p className="text-xs text-nova-navy/60 dark:text-white/60">
                          {reg.gradeCategory}-sinf • {reg.registeredAt}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => unregisterOlympiad(reg.olympiadId)}
                      className="rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:text-red-300"
                    >
                      Chiqish
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERTIFICATES */}
        {tab === "certificates" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  Sertifikatlarim
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Rasmiy NOVA PDF sertifikatlaringizni yuklab oling yoki
                  tekshiruv havolasini ulashing.
                </p>
              </div>
              <Link
                href="/verify"
                className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                Tekshiruv sahifasi
              </Link>
            </div>

            {myCertificates.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-8 text-center dark:border-white/15 dark:bg-white/[0.03]">
                <Award className="mx-auto h-9 w-9 text-nova-gold" />
                <p className="mt-3 text-sm font-bold text-nova-navy dark:text-white">
                  Hozircha sertifikatlaringiz yo&apos;q
                </p>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Admin tomonidan sertifikat berilishi bilan shu yerda PDF
                  shaklida ko&apos;rinadi.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {myCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="flex flex-col justify-between rounded-2xl border border-nova-navy/[0.08] bg-[#F5F6FA] p-5 dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <Badge variant="gold">{cert.category}</Badge>
                        <span className="font-mono text-[11px] text-nova-navy/55 dark:text-white/55">
                          {cert.issuedDate}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-nova-navy/70 dark:text-white/70">
                        Egasi: <strong>{cert.recipientName}</strong>
                      </p>
                      <p className="mt-2 font-mono text-xs font-semibold text-nova-blue dark:text-nova-gold">
                        Kod: {cert.verificationCode}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-nova-navy/[0.07] pt-3 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => downloadNovaCertificatePdf(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-3.5 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                      >
                        <Download className="h-3.5 w-3.5" />
                        NOVA PDF yuklab olish
                      </button>

                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Yuklangan PDF
                        </a>
                      )}

                      <Link
                        href={`/verify?code=${encodeURIComponent(
                          cert.verificationCode
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-white px-3.5 py-2 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/5 dark:text-white"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                        Tekshirish
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ANNOUNCEMENTS */}
        {tab === "announcements" && (
          <div className="space-y-4">
            {announcements.length === 0 ? (
              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <Bell className="mx-auto h-8 w-8 text-nova-gold" />
                <p className="mt-3 text-sm font-bold text-nova-navy dark:text-white">
                  Hozircha e&apos;lonlar yo&apos;q
                </p>
              </div>
            ) : (
              announcements.map((item) => (
                <article
                  key={item.id}
                  className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="gold">{item.category}</Badge>
                    <span className="font-mono text-xs text-nova-navy/55 dark:text-white/55">
                      {item.createdAt}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-nova-navy dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-nova-navy/75 dark:text-white/75">
                    {item.body}
                  </p>
                </article>
              ))
            )}
          </div>
        )}

        {/* PROFILE */}
        {tab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-2xl space-y-5 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8"
          >
            <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Profil sozlamalari
            </h2>

            {profileSaved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Ma&apos;lumotlar saqlandi.
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                Ism va familiya
              </label>
              <input
                type="text"
                required
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Sinf
                </label>
                <select
                  value={editGrade}
                  onChange={(e) => setEditGrade(e.target.value)}
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  {["5", "6", "7", "8", "9", "10", "11"].map((g) => (
                    <option key={g} value={g}>
                      {g}-sinf
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Asosiy fan
                </label>
                <select
                  value={editSubject}
                  onChange={(e) =>
                    setEditSubject(e.target.value as SubjectSlug)
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="mathematics">Matematika</option>
                  <option value="physics">Fizika</option>
                  <option value="english">Ingliz tili</option>
                  <option value="programming">Dasturlash</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
            >
              Saqlash
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
