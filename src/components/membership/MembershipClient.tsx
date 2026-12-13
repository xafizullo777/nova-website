"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, UserPlus } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

export function MembershipClient() {
  const { user, submitMembershipApplication } = useAuth();

  const [fullName, setFullName] = useState(user?.fullName || "");
  const [grade, setGrade] = useState(user?.grade || "10");
  const [primarySubject, setPrimarySubject] =
    useState<SubjectSlug>("mathematics");
  const [motivation, setMotivation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await submitMembershipApplication({
      fullName: fullName.trim() || user?.fullName || "NOVA O'quvchisi",
      grade,
      primarySubject,
      motivation,
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section className="nova-airy-bg py-8 pb-24 sm:py-12">
      <div className="nova-container max-w-3xl space-y-6">
        {/* Header */}
        <div className="rounded-3xl bg-[#101B32] p-6 text-white shadow-academic-lg sm:p-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-nova-gold px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-nova-navy">
            <UserPlus className="h-3.5 w-3.5" />
            Rasmiy a&apos;zolik
          </span>
          <h1 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
            NOVA klubiga a&apos;zo bo&apos;lish
          </h1>
          <p className="mt-1.5 text-xs text-white/75 sm:text-sm">
            5–11-sinf o&apos;quvchilari uchun ochiq. Arizangiz Admin tomonidan
            ko&apos;rib chiqilib tasdiqlanadi.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-nova-navy/[0.08] bg-white p-6 shadow-academic dark:border-white/10 dark:bg-[#101B32] sm:p-8">
          {!user ? (
            <div className="py-4 text-center">
              <ShieldCheck className="mx-auto h-10 w-10 text-nova-gold" />
              <h2 className="mt-3 font-display text-xl font-extrabold text-nova-navy dark:text-white">
                Avval tizimga kiring
              </h2>
              <p className="mt-1 text-sm text-nova-navy/65 dark:text-white/65">
                Ariza topshirish va uning holatini kuzatish uchun avval o&apos;quvchi
                akkauntingizga kiring yoki ro&apos;yxatdan o&apos;ting.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                >
                  Ro&apos;yxatdan o&apos;tish
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-full border border-nova-navy/15 px-5 py-2.5 text-sm font-bold text-nova-navy dark:border-white/15 dark:text-white"
                >
                  Kirish
                </Link>
              </div>
            </div>
          ) : submitted || user.membershipStatus === "pending" ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h2 className="mt-3 font-display text-xl font-extrabold text-nova-navy dark:text-white">
                Arizangiz qabul qilindi!
              </h2>
              <p className="mt-1 text-sm text-nova-navy/65 dark:text-white/65">
                Admin panelda ko&apos;rib chiqilgach, kabinetingizda rasmiy a&apos;zo
                holati faollashadi.
              </p>
              <Link
                href="/dashboard"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Kabinetga o&apos;tish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : user.membershipStatus === "approved" ? (
            <div className="py-4 text-center">
              <Badge variant="success">Tasdiqlangan a&apos;zo</Badge>
              <h2 className="mt-3 font-display text-xl font-extrabold text-nova-navy dark:text-white">
                Siz allaqachon NOVA rasmiy a&apos;zosisiz!
              </h2>
              <Link
                href="/dashboard"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-nova-blue px-6 py-2.5 text-sm font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
              >
                Kabinetga o&apos;tish
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-extrabold text-nova-navy dark:text-white">
                A&apos;zolik arizasi
              </h2>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Ism va familiyangiz
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Masalan, Aliyev Vali"
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                    Sinfingiz
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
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
                    Asosiy qiziqqan faningiz
                  </label>
                  <select
                    value={primarySubject}
                    onChange={(e) =>
                      setPrimarySubject(e.target.value as SubjectSlug)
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

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-nova-navy dark:text-white">
                  Nima uchun NOVA klubiga qo&apos;shilmoqchisiz?
                </label>
                <textarea
                  rows={4}
                  required
                  value={motivation}
                  onChange={(e) => setMotivation(e.target.value)}
                  placeholder="Qaysi olimpiadalarda qatnashmoqchisiz yoki qanday loyiha qilmoqchisiz — qisqacha yozing..."
                  className="w-full rounded-xl border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2.5 text-sm text-nova-navy outline-none focus:border-nova-blue focus:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-nova-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-nova-navy disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
              >
                {submitting ? "Yuborilmoqda..." : "Arizani yuborish"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
