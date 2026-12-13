"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
  GraduationCap,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { NovaLogo } from "@/components/ui/NovaLogo";
import type { SubjectSlug } from "@/types";

interface AuthViewProps {
  mode: "login" | "signup";
}

export function AuthView({ mode }: AuthViewProps) {
  const router = useRouter();
  const { signIn, signUp, signInDemo, isLiveBackend } = useAuth();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [grade, setGrade] = useState("10");
  const [primarySubject, setPrimarySubject] =
    useState<SubjectSlug>("mathematics");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res =
      mode === "login"
        ? await signIn(email, password)
        : await signUp({
            fullName,
            email,
            password,
            grade,
            primarySubject,
          });

    setSubmitting(false);
    if (!res.ok) {
      setError(res.error || "Authentication failed.");
      return;
    }

    router.push(email.trim().toLowerCase().startsWith("admin") ? "/admin" : "/dashboard");
  };

  const handleDemo = (role: "student" | "admin") => {
    signInDemo(role);
    router.push(role === "admin" ? "/admin" : "/dashboard");
  };

  return (
    <section className="nova-airy-bg py-10 sm:py-16">
      <div className="nova-container">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-nova-navy/10 bg-white shadow-academic-lg dark:border-white/12 dark:bg-[#101B32] lg:grid-cols-12">
          {/* Left Visual Brand Column */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#101B32] p-8 text-white sm:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-nova-blue/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-nova-gold/20 blur-3xl"
            />

            <div className="relative space-y-6">
              <div className="[&_span]:text-white">
                <NovaLogo showSubtitle size="md" />
              </div>

              <div className="space-y-3 pt-2">
                <h1 className="font-display text-3xl font-extrabold leading-tight text-white">
                  {mode === "login"
                    ? "Welcome Back to NOVA."
                    : "Start Your Academic Journey."}
                </h1>
                <p className="text-sm leading-relaxed text-white/75">
                  Register for Grades 5–11 olympiads, track membership reviews,
                  and access verified certificates in one student portal.
                </p>
              </div>

              <div className="relative mx-auto h-40 w-40 nova-float">
                <Image
                  src="/images/nova-crystal-hero.webp"
                  alt="NOVA 3D Crystal Emblem"
                  fill
                  sizes="160px"
                  className="rounded-full object-contain shadow-2xl"
                />
              </div>
            </div>

            <div className="relative mt-6 space-y-2 border-t border-white/10 pt-5 text-xs text-white/75">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-nova-gold">
                LEARN. INVESTIGATE. COMPETE. CREATE.
              </p>
              <p>
                {isLiveBackend
                  ? "Connected to live Supabase Auth & PostgreSQL."
                  : "Interactive Preview Mode active — connect Supabase in Vercel anytime."}
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="p-7 sm:p-10 lg:col-span-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-nova-navy dark:text-white">
                  {mode === "login" ? "Sign In" : "Create Student Account"}
                </h2>
                <p className="mt-1 text-xs text-nova-navy/60 dark:text-white/60">
                  {mode === "login"
                    ? "Access your NOVA Student Dashboard or Admin Console."
                    : "Open registration for Grades 5–11 — no invite code required."}
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap rounded-full border border-nova-blue/20 bg-nova-blue/8 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-nova-blue dark:border-nova-gold/30 dark:bg-nova-gold/15 dark:text-nova-gold">
                {isLiveBackend ? "Live Auth" : "Preview Ready"}
              </span>
            </div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700 dark:border-red-500/30 dark:bg-red-950/40 dark:text-red-200">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Password
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                  />
                </div>
              </div>

              {mode === "signup" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                      Grade Level
                    </label>
                    <div className="relative">
                      <GraduationCap className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
                      <select
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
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
                    <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                      Primary Pillar
                    </label>
                    <select
                      value={primarySubject}
                      onChange={(e) =>
                        setPrimarySubject(e.target.value as SubjectSlug)
                      }
                      className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-3.5 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-[#0B1324] dark:text-white"
                    >
                      <option value="mathematics">Mathematics</option>
                      <option value="physics">Physics</option>
                      <option value="english">English</option>
                      <option value="programming">Programming</option>
                    </select>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-nova-blue px-5 py-3 text-sm font-bold text-white shadow-academic transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft"
              >
                <span>
                  {submitting
                    ? "Please wait..."
                    : mode === "login"
                    ? "Sign In"
                    : "Create Account"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Instant Preview Access Buttons (when Supabase env vars are not yet set) */}
            {!isLiveBackend && (
              <div className="mt-6 rounded-2xl border border-nova-gold/30 bg-[#FEF8EC] p-4 dark:border-nova-gold/25 dark:bg-nova-gold/10">
                <p className="flex items-center gap-1.5 text-xs font-bold text-nova-navy dark:text-nova-gold">
                  <Sparkles className="h-3.5 w-3.5 text-nova-gold-deep dark:text-nova-gold" />
                  Instant Interactive Preview (No Setup Needed)
                </p>
                <p className="mt-1 text-[11px] text-nova-navy/70 dark:text-white/70">
                  Test the full Student Dashboard and Admin Control Panel right
                  now before connecting Supabase:
                </p>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleDemo("student")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-nova-navy shadow-sm transition hover:bg-nova-blue hover:text-white dark:bg-white/10 dark:text-white dark:hover:bg-nova-gold dark:hover:text-nova-navy"
                  >
                    <User className="h-3.5 w-3.5" />
                    Open Student Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemo("admin")}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-nova-navy px-3.5 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-nova-blue dark:bg-nova-gold dark:text-nova-navy"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Open Admin Console
                  </button>
                </div>
              </div>
            )}

            <p className="mt-6 text-center text-xs text-nova-navy/65 dark:text-white/65">
              {mode === "login" ? (
                <>
                  New to NOVA?{" "}
                  <Link
                    href="/signup"
                    className="font-bold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    Create a student account
                  </Link>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-bold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    Sign in
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
