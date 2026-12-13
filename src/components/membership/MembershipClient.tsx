"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  UserPlus,
  Award,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { useAuth } from "@/lib/auth/AuthProvider";
import type { SubjectSlug } from "@/types";

const MEMBERSHIP_STAGES = [
  {
    status: "not_applied",
    label: "Not Applied",
    description:
      "Your NOVA student account is active and can browse public olympiads, departments, and events without applying for formal society membership.",
  },
  {
    status: "pending",
    label: "Pending Review",
    description:
      "Your formal membership application has been submitted and is currently being reviewed by the NOVA Executive Council.",
  },
  {
    status: "approved",
    label: "Approved Member",
    description:
      "You hold official NOVA Society Member status with access to mentored research tracks, academic groups, and society governance opportunities.",
  },
  {
    status: "rejected",
    label: "Reapply Next Cycle",
    description:
      "Your account remains fully active. You receive constructive feedback and may submit an updated application in the next review window.",
  },
] as const;

const MEMBERSHIP_BENEFITS = [
  "Official NOVA Science & Olympiad Society member recognition and verified digital ID",
  "Priority placement in faculty-mentored scientific research projects and symposia",
  "Structured preparation cohorts across Mathematics, Physics, English, and Programming",
  "Eligibility for NOVA Leadership committees, problem-setting workshops, and peer mentoring",
  "Direct updates on inter-school collaborations and international olympiad schedules",
];

const PILLARS: { label: string; slug: SubjectSlug }[] = [
  { label: "Mathematics", slug: "mathematics" },
  { label: "Physics", slug: "physics" },
  { label: "English", slug: "english" },
  { label: "Programming", slug: "programming" },
];

export function MembershipClient() {
  const { user, isLiveBackend, submitMembershipApplication } = useAuth();
  const [fullName, setFullName] = useState(user?.fullName || "");
  const [grade, setGrade] = useState(user?.grade || "10");
  const [selectedFocus, setSelectedFocus] = useState<SubjectSlug>("mathematics");
  const [motivation, setMotivation] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    await submitMembershipApplication({
      fullName: fullName.trim() || user?.fullName || "NOVA Applicant",
      grade,
      primarySubject: selectedFocus,
      motivation,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Join the Society"
        title="NOVA Membership"
        description="Understand the clear distinction between creating an open NOVA student account and applying for official society membership."
        badgeText="Open Access + Official Track"
        actions={
          <>
            <Button href="#membership-application" variant="primary" size="md">
              Apply Now
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/dashboard" variant="outline" size="md">
              Open Student Portal
            </Button>
          </>
        }
      />

      {/* Two-Track Architecture: Account vs Membership */}
      <section
        id="membership-pathway"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <SectionHeader
          eyebrow="Two-Tier Access"
          title="Open Account vs. Official Membership"
          description="NOVA keeps platform access open to every student while reserving official society membership for applicants reviewed by the Executive Council."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <FadeIn>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-nova-navy/[0.08] bg-white p-8 shadow-academic dark:border-white/10 dark:bg-[#101B32]/85">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-blue/15 text-nova-blue dark:text-nova-gold">
                    <UserPlus className="h-6 w-6" />
                  </div>
                  <Badge variant="blue">Open Registration</Badge>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  1. NOVA Student Account
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-white/75">
                  Anyone can register an account without an invitation. Every
                  new account starts with the{" "}
                  <span className="font-semibold text-nova-navy dark:text-white">
                    student
                  </span>{" "}
                  role and can immediately participate in public olympiads,
                  explore departments, and track events.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-nova-navy/80 dark:text-white/80">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                    <span>No invitation code required</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                    <span>Register for open school and inter-school olympiads</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
                    <span>Optional membership application inside your dashboard</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-nova-blue/20 bg-nova-blue/8 px-4 py-3 text-xs text-nova-navy/80 dark:text-white/80">
                Account statuses: <code className="font-mono">active</code>,{" "}
                <code className="font-mono">email_unverified</code>,{" "}
                <code className="font-mono">suspended</code>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="flex h-full flex-col justify-between rounded-3xl border border-nova-gold/35 bg-[#101B32] p-8 text-white shadow-academic-lg">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nova-gold/20 text-nova-gold">
                    <Award className="h-6 w-6" />
                  </div>
                  <Badge variant="gold">Reviewed by Admins</Badge>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold text-white">
                  2. Official NOVA Society Membership
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  Optional formal membership for dedicated learners who want to
                  join mentored research teams, intensive olympiad cohorts, and
                  society initiatives. Applications are reviewed and approved or
                  declined by NOVA Administrators.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-white/85">
                  {MEMBERSHIP_BENEFITS.slice(0, 4).map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-nova-gold" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-xl border border-nova-gold/25 bg-nova-gold/10 px-4 py-3 text-xs text-nova-gold">
                Membership statuses:{" "}
                <code className="font-mono">not_applied</code>,{" "}
                <code className="font-mono">pending</code>,{" "}
                <code className="font-mono">approved</code>,{" "}
                <code className="font-mono">rejected</code>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Membership Status Lifecycle */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Transparent Lifecycle"
          title="Application Status Stages"
          description="Every student can monitor their membership review state clearly from their personal dashboard."
        />

        <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MEMBERSHIP_STAGES.map((stage, idx) => (
            <StaggerItem key={stage.status}>
              <div className="flex h-full flex-col rounded-2xl border border-nova-navy/[0.08] bg-white p-5 shadow-academic dark:border-white/10 dark:bg-[#101B32]/85">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-nova-blue dark:text-nova-gold">
                    0{idx + 1}
                  </span>
                  <Clock className="h-4 w-4 text-nova-navy/40 dark:text-white/40" />
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
                  {stage.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-nova-navy/70 dark:text-white/70">
                  {stage.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>

      {/* Live Interactive Membership Application Form */}
      <section
        id="membership-application"
        className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
      >
        <FadeIn>
          <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-7 shadow-academic dark:border-white/10 dark:bg-[#101B32]/90 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-nova-blue dark:text-nova-gold">
                  Society Application
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold text-nova-navy dark:text-white sm:text-3xl">
                  Apply for Official NOVA Membership
                </h2>
              </div>
              <Badge variant="gold">
                <Sparkles className="mr-1 h-3 w-3" />
                {isLiveBackend ? "Live Submission" : "Interactive Portal Ready"}
              </Badge>
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-nova-blue/20 bg-[#EFF4FF] p-3.5 text-xs text-nova-navy/75 dark:border-nova-gold/25 dark:bg-nova-gold/10 dark:text-white/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-nova-blue dark:text-nova-gold" />
              <span>
                {isLiveBackend
                  ? "Your application is sent directly to the NOVA Executive Council review queue in Supabase."
                  : "Interactive Preview Mode: submitting sends your application straight to the Admin Console review queue and updates your Student Dashboard status to Pending Review."}
              </span>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <ShieldCheck className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-400" />
                <h3 className="mt-3 font-display text-xl font-bold text-nova-navy dark:text-white">
                  Application Submitted for Review
                </h3>
                <p className="mt-2 text-sm text-nova-navy/75 dark:text-white/75">
                  Your application for the{" "}
                  <strong className="capitalize">{selectedFocus}</strong>{" "}
                  department is now in the review queue.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-5 py-2.5 text-xs font-bold text-white transition hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy"
                  >
                    View in Student Dashboard
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 px-4 py-2.5 text-xs font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:text-white"
                  >
                    Review in Admin Console
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="member-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-white/70"
                    >
                      Full Name
                    </label>
                    <input
                      id="member-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="member-grade"
                      className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-white/70"
                    >
                      Grade Level
                    </label>
                    <select
                      id="member-grade"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                    >
                      {["5", "6", "7", "8", "9", "10", "11"].map((g) => (
                        <option key={g} value={g}>
                          Grade {g}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-white/70">
                    Primary Academic Pillar
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {PILLARS.map((pillar) => (
                      <button
                        key={pillar.slug}
                        type="button"
                        onClick={() => setSelectedFocus(pillar.slug)}
                        className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                          selectedFocus === pillar.slug
                            ? "border-nova-blue bg-nova-blue text-white dark:border-nova-gold dark:bg-nova-gold dark:text-nova-navy"
                            : "border-nova-navy/15 text-nova-navy/70 hover:border-nova-blue/40 dark:border-white/15 dark:text-white/70"
                        }`}
                      >
                        {pillar.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="member-statement"
                    className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-white/70"
                  >
                    Academic Motivation
                  </label>
                  <textarea
                    id="member-statement"
                    rows={3}
                    required
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    placeholder="Briefly describe your scientific curiosity, olympiad goals, or research interests..."
                    className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-nova-navy/55 dark:text-white/55">
                    {user
                      ? `Submitting as ${user.fullName}`
                      : "You can also sign in first to link this to your student account."}
                  </p>
                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={submitting}
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
