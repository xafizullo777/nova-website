"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Award,
  Bell,
  Check,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileUp,
  LogOut,
  Plus,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  useAuth,
  type AnnouncementItem,
  type CertificateItem,
} from "@/lib/auth/AuthProvider";
import { downloadNovaCertificatePdf } from "@/lib/certificates/generateCertificatePdf";
import { Badge } from "@/components/ui/Badge";
import { SubjectSticker } from "@/components/ui/SubjectSticker";

type AdminTab = "overview" | "memberships" | "certificates" | "announcements";

export function AdminDashboardClient() {
  const router = useRouter();
  const {
    user,
    loading,
    isLiveBackend,
    profiles,
    applications,
    registrations,
    announcements,
    certificates,
    signInDemo,
    signOut,
    reviewMembershipApplication,
    publishAnnouncement,
    deleteAnnouncement,
    issueCertificate,
    deleteCertificate,
  } = useAuth();

  const [tab, setTab] = useState<AdminTab>("overview");
  const [annTitle, setAnnTitle] = useState("");
  const [annCategory, setAnnCategory] =
    useState<AnnouncementItem["category"]>("Olympiad");
  const [annBody, setAnnBody] = useState("");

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

  if (!user || user.role !== "admin") {
    return (
      <section className="nova-airy-bg py-16">
        <div className="nova-container max-w-2xl text-center">
          <div className="rounded-3xl border border-nova-navy/10 bg-white p-8 shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-nova-navy text-nova-gold">
              <ShieldCheck className="h-7 w-7" />
            </div>
            <h1 className="mt-5 font-display text-3xl font-extrabold text-nova-navy dark:text-white">
              NOVA Admin Console
            </h1>
            <p className="mt-2 text-sm text-nova-navy/70 dark:text-white/70">
              Restricted to NOVA Executive Council administrators for reviewing
              membership applications, issuing verified certificates, and
              publishing announcements.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                Admin Sign In
              </Link>
              {!isLiveBackend && (
                <button
                  type="button"
                  onClick={() => signInDemo("admin")}
                  className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-5 py-3 text-sm font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Sparkles className="h-4 w-4 text-nova-gold" />
                  Launch Admin Preview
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
      setCertError("Please provide both recipient name and certificate title.");
      return;
    }

    if (certFile && certFile.type !== "application/pdf") {
      setCertError("Only PDF (.pdf) files can be uploaded.");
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
      setCertError(res.error || "Failed to issue certificate.");
      return;
    }

    setCertTitle("");
    setCertFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setCertSuccess(`Certificate issued successfully for ${recipient}.`);
  };

  return (
    <section className="nova-airy-bg py-8 pb-20 sm:py-12">
      <div className="nova-container space-y-6">
        {/* Admin Header Card */}
        <div className="rounded-3xl bg-[#101B32] p-6 text-white shadow-academic-lg sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Admin Console
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-0.5 font-mono text-[11px] text-white/80">
                  <Database className="h-3 w-3 text-nova-gold" />
                  {isLiveBackend ? "Supabase Connected" : "Preview Mode (Local)"}
                </span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                NOVA Platform Management
              </h1>
              <p className="mt-1 text-xs text-white/70">
                Review membership applications, issue official PDF certificates,
                and publish verified society announcements.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href="/verify"
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Verify Portal
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                Student View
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
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "overview" as const, label: "Overview", icon: Sparkles },
            {
              id: "memberships" as const,
              label: `Membership Queue (${pendingApps.length} pending)`,
              icon: Users,
            },
            {
              id: "certificates" as const,
              label: `Certificates (${certificates.length})`,
              icon: Award,
            },
            {
              id: "announcements" as const,
              label: `Announcements (${announcements.length})`,
              icon: Bell,
            },
          ].map((item) => {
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

        {/* OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Pending Applications",
                  value: pendingApps.length,
                  icon: Users,
                  tone: "text-amber-600 dark:text-amber-300",
                },
                {
                  label: "Registered Profiles",
                  value: profiles.length,
                  icon: ShieldCheck,
                  tone: "text-nova-blue dark:text-nova-gold",
                },
                {
                  label: "Issued Certificates",
                  value: certificates.length,
                  icon: Award,
                  tone: "text-emerald-600 dark:text-emerald-300",
                },
                {
                  label: "Live Announcements",
                  value: announcements.length,
                  icon: Bell,
                  tone: "text-purple-600 dark:text-purple-300",
                },
              ].map((kpi) => {
                const Icon = kpi.icon;
                return (
                  <div
                    key={kpi.label}
                    className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]"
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
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32]">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                  Recent Membership Applications
                </h2>
                <button
                  type="button"
                  onClick={() => setTab("memberships")}
                  className="text-xs font-bold text-nova-blue hover:underline dark:text-nova-gold"
                >
                  Open Review Queue
                </button>
              </div>
              {applications.length === 0 ? (
                <p className="mt-4 text-sm text-nova-navy/65 dark:text-white/65">
                  No applications submitted yet. Submit a test application on
                  the{" "}
                  <Link
                    href="/membership"
                    className="font-bold text-nova-blue underline dark:text-nova-gold"
                  >
                    Membership page
                  </Link>{" "}
                  to test the Approve / Reject workflow live.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {applications.slice(0, 4).map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-nova-navy/[0.07] bg-[#F5F6FA] p-4 dark:border-white/10 dark:bg-white/[0.04]"
                    >
                      <div className="flex items-center gap-3">
                        <SubjectSticker subject={app.primarySubject} size="sm" />
                        <div>
                          <p className="text-sm font-bold text-nova-navy dark:text-white">
                            {app.fullName} (Grade {app.grade})
                          </p>
                          <p className="text-xs text-nova-navy/60 dark:text-white/60">
                            Submitted {app.submittedAt}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant={
                          app.status === "approved"
                            ? "success"
                            : app.status === "rejected"
                            ? "neutral"
                            : "gold"
                        }
                      >
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}

              <p className="mt-5 text-xs text-nova-navy/55 dark:text-white/55">
                Current session olympiad registrations tracked:{" "}
                <strong>{registrations.length}</strong>.
              </p>
            </div>
          </div>
        )}

        {/* MEMBERSHIP QUEUE */}
        {tab === "memberships" && (
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
              Membership Applications Queue
            </h2>
            {applications.length === 0 ? (
              <p className="mt-4 text-sm text-nova-navy/65 dark:text-white/65">
                Queue is empty. Applications submitted from{" "}
                <Link
                  href="/membership"
                  className="font-bold text-nova-blue underline dark:text-nova-gold"
                >
                  /membership
                </Link>{" "}
                appear here immediately for Executive Council review.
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
                            <Badge variant="blue">Grade {app.grade}</Badge>
                            <Badge
                              variant={
                                app.status === "approved"
                                  ? "success"
                                  : app.status === "rejected"
                                  ? "neutral"
                                  : "gold"
                              }
                            >
                              {app.status}
                            </Badge>
                          </div>
                          <p className="mt-2 text-sm text-nova-navy/75 dark:text-white/75">
                            {app.motivation}
                          </p>
                          <p className="mt-1 text-xs text-nova-navy/50 dark:text-white/50">
                            Submitted {app.submittedAt}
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
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            reviewMembershipApplication(app.id, "rejected")
                          }
                          className="inline-flex items-center gap-1 rounded-full border border-red-300 bg-white px-3.5 py-1.5 text-xs font-bold text-red-600 transition hover:bg-red-50 dark:border-red-500/30 dark:bg-transparent dark:text-red-300"
                        >
                          <X className="h-3.5 w-3.5" />
                          Reject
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
                  Issue Official Certificate
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  Generates a unique verification code and official NOVA PDF.
                  Optionally attach a custom PDF file.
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
                  Assign to Registered Student
                </label>
                <select
                  value={selectedUserId}
                  onChange={(e) => handleSelectStudent(e.target.value)}
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="">
                    {profiles.length > 0
                      ? "Select student account..."
                      : "Assign to current account"}
                  </option>
                  {profiles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.fullName} — Grade {p.grade} ({p.email})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Recipient Full Name (Printed on PDF)
                </label>
                <input
                  type="text"
                  required
                  value={certRecipientName}
                  onChange={(e) => setCertRecipientName(e.target.value)}
                  placeholder="e.g., Full Student Name"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Certificate Title / Distinction
                </label>
                <input
                  type="text"
                  required
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  placeholder="e.g., 1st Place — NOVA Mathematics Olympiad"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Category
                </label>
                <select
                  value={certCategory}
                  onChange={(e) =>
                    setCertCategory(
                      e.target.value as CertificateItem["category"]
                    )
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="Olympiad">Olympiad</option>
                  <option value="Research">Research</option>
                  <option value="Membership">Membership</option>
                  <option value="Event">Event</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Custom PDF File (Optional)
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
                    className="block w-full text-xs text-nova-navy/75 file:mr-3 file:rounded-full file:border-0 file:bg-nova-blue/10 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-nova-blue hover:file:bg-nova-blue/20 dark:text-white/75 dark:file:bg-nova-gold/15 dark:file:text-nova-gold"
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
                        Clear
                      </button>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[11px] text-nova-navy/55 dark:text-white/55">
                      Leave empty to auto-generate the official Navy &amp; Gold
                      NOVA PDF certificate.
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
                {certSubmitting ? "Issuing Certificate..." : "Issue Certificate"}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {certificates.length === 0 ? (
                <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-8 text-center shadow-academic dark:border-white/10 dark:bg-[#101B32]">
                  <Award className="mx-auto h-8 w-8 text-nova-gold" />
                  <p className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                    No certificates issued yet
                  </p>
                  <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                    Use the form to issue an auto-generated NOVA PDF or upload a
                    custom PDF certificate for any registered student.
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
                          Awarded to {cert.recipientName}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => deleteCertificate(cert.id)}
                        aria-label="Delete certificate"
                        className="shrink-0 rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40 dark:hover:bg-red-950/40 dark:hover:text-red-300"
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
                        Download NOVA PDF
                      </button>

                      {cert.fileUrl && (
                        <a
                          href={cert.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Open Uploaded PDF
                        </a>
                      )}

                      <Link
                        href={`/verify?code=${encodeURIComponent(
                          cert.verificationCode
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-1.5 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white"
                      >
                        <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                        Verify Link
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
                Publish Announcement
              </h2>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  placeholder="e.g., Spring Mathematics Olympiad Registration"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Category
                </label>
                <select
                  value={annCategory}
                  onChange={(e) =>
                    setAnnCategory(
                      e.target.value as AnnouncementItem["category"]
                    )
                  }
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                >
                  <option value="Olympiad">Olympiad</option>
                  <option value="Research">Research</option>
                  <option value="Events">Events</option>
                  <option value="General">General</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-nova-navy dark:text-white">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={annBody}
                  onChange={(e) => setAnnBody(e.target.value)}
                  placeholder="Write official details for NOVA students..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-nova-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
              >
                <Plus className="h-4 w-4" />
                Publish to Student Portal
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {announcements.map((ann) => (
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
                    aria-label="Delete announcement"
                    className="rounded-lg p-2 text-nova-navy/40 transition hover:bg-red-50 hover:text-red-600 dark:text-white/40 dark:hover:bg-red-950/40 dark:hover:text-red-300"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
