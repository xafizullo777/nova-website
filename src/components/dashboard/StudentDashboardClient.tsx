"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  Calendar,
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
import { SAMPLE_EVENTS } from "@/data/events";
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
      <section className="nova-airy-bg py-16">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-nova-blue/10 text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
              <User className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
              Student Dashboard
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Sign in to view your registered olympiads, membership status,
              announcements, and verified certificates.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Sign In
                <ArrowRight className="h-4 w-4" />
              </Link>
              {!isLiveBackend && (
                <button
                  type="button"
                  onClick={() => signInDemo("student")}
                  className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Sparkles className="h-4 w-4 text-nova-gold" />
                  Launch Student Preview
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
      ? "Approved Member"
      : user.membershipStatus === "pending"
      ? "Pending Review"
      : user.membershipStatus === "rejected"
      ? "Reapply Next Cycle"
      : "Open Student Account";

  const membershipVariant =
    user.membershipStatus === "approved"
      ? "success"
      : user.membershipStatus === "pending"
      ? "gold"
      : "blue";

  return (
    <section className="nova-airy-bg py-8 pb-20 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Top Navy-and-Gold Welcome Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-[#101B32] p-6 text-white shadow-academic-lg sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full bg-nova-blue/35 blur-3xl"
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <SubjectSticker subject={user.primarySubject} size="lg" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-nova-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                    {user.role === "admin"
                      ? "Admin"
                      : user.role === "member"
                      ? "NOVA Member"
                      : "Student"}
                  </span>
                  <span className="font-mono text-xs text-white/70">
                    Grade {user.grade} •{" "}
                    {isLiveBackend ? "Live Account" : "Interactive Preview"}
                  </span>
                </div>
                <h1 className="mt-1.5 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Welcome back, {user.fullName}!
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
                  Admin Console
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
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Pill Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview" as const, label: "Overview", icon: Sparkles },
            {
              id: "olympiads" as const,
              label: `My Olympiads (${registrations.length})`,
              icon: Trophy,
            },
            {
              id: "certificates" as const,
              label: `Certificates (${myCertificates.length})`,
              icon: Award,
            },
            {
              id: "announcements" as const,
              label: `Announcements (${announcements.length})`,
              icon: Bell,
            },
            { id: "profile" as const, label: "Profile & Settings", icon: Settings },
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

        {/* OVERVIEW TAB */}
        {tab === "overview" && (
          <div className="space-y-6">
            {/* 3 Bento KPI Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-nova-navy/55 dark:text-white/55">
                    Membership Status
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
                    ? "Apply for Official Membership"
                    : "View Membership Details"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-nova-navy/55 dark:text-white/55">
                    Registered Olympiads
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
                  Browse &amp; Register
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-nova-navy/55 dark:text-white/55">
                    Verified Certificates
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
                  {myCertificates.length > 0
                    ? "View & Download PDFs"
                    : "Open Certificates"}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Two-Column Activity Bento */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-7">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                    My Olympiad Registrations
                  </h2>
                  <Link
                    href="/olympiads"
                    className="text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    + Register New
                  </Link>
                </div>

                {registrations.length === 0 ? (
                  <div className="mt-5 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-6 text-center dark:border-white/15 dark:bg-white/[0.03]">
                    <p className="text-sm font-semibold text-nova-navy dark:text-white">
                      No olympiads registered yet
                    </p>
                    <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                      Open any olympiad on the Olympiads page and click
                      &ldquo;Register for Olympiad&rdquo; to track it here.
                    </p>
                    <Link
                      href="/olympiads"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                    >
                      Explore Olympiads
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
                              Grades {reg.gradeCategory} • Registered{" "}
                              {reg.registeredAt}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => unregisterOlympiad(reg.olympiadId)}
                          aria-label="Cancel registration"
                          className="rounded-lg p-2 text-nova-navy/45 transition hover:bg-red-50 hover:text-red-600 dark:text-white/45 dark:hover:bg-red-950/40 dark:hover:text-red-300"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] lg:col-span-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                    Upcoming Schedule
                  </h2>
                  <Link
                    href="/events"
                    className="text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    Calendar
                  </Link>
                </div>
                <div className="mt-4 space-y-3">
                  {SAMPLE_EVENTS.slice(0, 3).map((evt) => (
                    <div
                      key={evt.id}
                      className="rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-3.5 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <p className="text-sm font-bold text-nova-navy dark:text-white">
                        {evt.title}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-nova-navy/60 dark:text-white/60">
                        <Calendar className="h-3.5 w-3.5 text-nova-gold" />
                        {evt.dateLabel}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* OLYMPIADS TAB */}
        {tab === "olympiads" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                Registered Olympiads
              </h2>
              <Link
                href="/olympiads"
                className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Browse All Olympiads
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            {registrations.length === 0 ? (
              <p className="mt-6 text-sm text-nova-navy/65 dark:text-white/65">
                You have not registered for any olympiads yet. Visit the
                Olympiads catalog to select your grade tier.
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
                          Grades {reg.gradeCategory} • {reg.registeredAt}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => unregisterOlympiad(reg.olympiadId)}
                      className="rounded-xl border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:text-red-300 dark:hover:bg-red-950/40"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERTIFICATES TAB */}
        {tab === "certificates" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  My Verified Certificates
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Download official NOVA PDF certificates or share your unique
                  verification link.
                </p>
              </div>
              <Link
                href="/verify"
                className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                Public Verification Portal
              </Link>
            </div>

            {myCertificates.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-nova-navy/15 bg-[#F5F6FA] p-8 text-center dark:border-white/15 dark:bg-white/[0.03]">
                <Award className="mx-auto h-9 w-9 text-nova-gold" />
                <p className="mt-3 text-sm font-bold text-nova-navy dark:text-white">
                  No certificates issued yet
                </p>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Once NOVA Executive Council verifies your olympiad results or
                  research contribution, your downloadable PDF certificates will
                  appear here.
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
                        Awarded to <strong>{cert.recipientName}</strong>
                      </p>
                      <p className="mt-2 font-mono text-xs font-semibold text-nova-blue dark:text-nova-gold">
                        ID: {cert.verificationCode}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-nova-navy/[0.07] dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => downloadNovaCertificatePdf(cert)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-3.5 py-2 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download Official PDF
                      </button>

                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open Uploaded PDF
                        </a>
                      )}

                      <Link
                        href={`/verify?code=${encodeURIComponent(
                          cert.verificationCode
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-white px-3.5 py-2 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                        Verify Online
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ANNOUNCEMENTS TAB */}
        {tab === "announcements" && (
          <div className="space-y-4">
            {announcements.map((item) => (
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
            ))}
          </div>
        )}

        {/* PROFILE TAB */}
        {tab === "profile" && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-2xl space-y-5 rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8"
          >
            <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Student Profile Settings
            </h2>

            {profileSaved && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                Profile updated successfully.
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                Full Name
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
                  Grade Level
                </label>
                <select
                  value={editGrade}
                  onChange={(e) => setEditGrade(e.target.value)}
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  {["5", "6", "7", "8", "9", "10", "11"].map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Primary Academic Pillar
                </label>
                <select
                  value={editSubject}
                  onChange={(e) =>
                    setEditSubject(e.target.value as SubjectSlug)
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="mathematics">Mathematics</option>
                  <option value="physics">Physics</option>
                  <option value="english">English</option>
                  <option value="programming">Programming</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
            >
              Save Changes
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
