"use client";

import React from "react";
import { GraduationCap, ShieldCheck, User } from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { ROLE_LABELS } from "@/lib/auth/roles";
import { Badge } from "@/components/ui/Badge";
import type { SubjectSlug } from "@/types";

const SUBJECT_NAMES: Record<SubjectSlug, string> = {
  mathematics: "Matematika",
  physics: "Fizika",
  english: "Ingliz tili",
  programming: "Dasturlash",
};

export function LeadershipClient() {
  const { publicTeam } = useAuth();

  return (
    <div className="nova-container py-8 sm:py-12">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-nova-navy via-[#13294B] to-[#1A3A6C] p-6 text-white shadow-xl sm:p-9">
        <div className="max-w-2xl space-y-3">
          <Badge variant="gold">
            <GraduationCap className="mr-1.5 h-3.5 w-3.5" />
            NOVA JAMOASI
          </Badge>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-4xl">
            Rahbariyat va Mentorlar
          </h1>
          <p className="text-sm leading-relaxed text-white/80 sm:text-base">
            NOVA — Science &amp; Olympiad Society olimpiadalari, darslari va
            ilmiy loyihalarini boshqaruvchi rasmiy maktab jamoasi.
          </p>
        </div>
      </div>

      {publicTeam.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-nova-navy/10 bg-white p-8 text-center shadow-sm dark:border-white/10 dark:bg-[#101B32]">
          <ShieldCheck className="mx-auto h-10 w-10 text-nova-blue/50 dark:text-nova-gold/60" />
          <h2 className="mt-3 font-display text-lg font-bold text-nova-navy dark:text-white">
            Jamoa tarkibi shakllantirilmoqda
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-nova-navy/65 dark:text-white/65">
            Bosh Admin tomonidan tayinlangan jamoa a&apos;zolari va mentorlar
            shu yerda avtomatik ko&apos;rinadi.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {publicTeam.map((member) => (
            <div
              key={member.id}
              className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-nova-blue/10 text-nova-blue dark:bg-nova-gold/20 dark:text-nova-gold">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
                    {member.fullName}
                  </h2>
                  <p className="text-xs font-bold text-nova-blue dark:text-nova-gold">
                    {member.staffTitle || ROLE_LABELS[member.role]}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold">
                <span className="rounded-full bg-nova-navy/[0.06] px-2.5 py-1 text-nova-navy/75 dark:bg-white/10 dark:text-white/75">
                  {ROLE_LABELS[member.role]}
                </span>
                {member.grade && (
                  <span className="rounded-full bg-nova-navy/[0.06] px-2.5 py-1 text-nova-navy/75 dark:bg-white/10 dark:text-white/75">
                    {member.grade}-sinf
                  </span>
                )}
                <span className="rounded-full bg-nova-blue/10 px-2.5 py-1 text-nova-blue dark:bg-nova-gold/15 dark:text-nova-gold">
                  {SUBJECT_NAMES[member.primarySubject] || member.primarySubject}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
