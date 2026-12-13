"use client";

import React, { useMemo, useState } from "react";
import { Check, Search, ShieldCheck, Users } from "lucide-react";
import { useAuth, type ProfileSummary } from "@/lib/auth/AuthProvider";
import {
  isStaffRole,
  ROLE_LABELS,
  ROLE_PERMISSIONS_SUMMARY,
  type StaffRole,
  type UserRole,
} from "@/lib/auth/roles";

const STAFF_ROLES: StaffRole[] = [
  "admin",
  "exam_manager",
  "mentor",
  "content_manager",
  "coordinator",
];

export function AdminTeamTab() {
  const { user, profiles, updateMemberRole } = useAuth();
  const [query, setQuery] = useState("");
  const [draftRoles, setDraftRoles] = useState<Record<string, UserRole>>({});
  const [draftTitles, setDraftTitles] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, string>>({});

  const staffMembers = useMemo(
    () => profiles.filter((p) => isStaffRole(p.role)),
    [profiles]
  );

  const filteredProfiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q)
    );
  }, [profiles, query]);

  const handleSave = async (profile: ProfileSummary) => {
    const nextRole = draftRoles[profile.id] ?? profile.role;
    const nextTitle =
      draftTitles[profile.id] !== undefined
        ? draftTitles[profile.id]
        : profile.staffTitle || "";

    setSavingId(profile.id);
    const res = await updateMemberRole({
      userId: profile.id,
      role: nextRole,
      staffTitle: nextTitle,
    });
    setSavingId(null);

    setFeedback((prev) => ({
      ...prev,
      [profile.id]: res.ok
        ? "Saqlandi!"
        : `Xatolik: ${res.error || "Saqlab bo'lmadi"}`,
    }));
  };

  return (
    <div className="space-y-6">
      {/* Role Permissions Legend */}
      <div className="rounded-3xl border border-nova-navy/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-[#101B32]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
          <h2 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
            Rollar va ularning ruxsatlari
          </h2>
        </div>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {STAFF_ROLES.map((r) => (
            <div
              key={r}
              className="rounded-2xl bg-nova-navy/[0.03] p-3 text-xs dark:bg-white/[0.04]"
            >
              <div className="font-bold text-nova-navy dark:text-white">
                {ROLE_LABELS[r]}
              </div>
              <p className="mt-0.5 text-nova-navy/65 dark:text-white/65">
                {ROLE_PERMISSIONS_SUMMARY[r]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Current Active Team */}
      <div className="rounded-3xl border border-nova-blue/20 bg-nova-blue/[0.03] p-5 dark:border-nova-gold/25 dark:bg-nova-gold/[0.06]">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-nova-blue dark:text-nova-gold" />
          <h3 className="font-display text-base font-extrabold text-nova-navy dark:text-white">
            Hozirgi NOVA Jamoasi ({staffMembers.length})
          </h3>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {staffMembers.map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-nova-navy/10 bg-white px-3.5 py-2 text-xs shadow-sm dark:border-white/10 dark:bg-[#101B32]"
            >
              <div className="font-bold text-nova-navy dark:text-white">
                {m.fullName}
              </div>
              <div className="text-[11px] text-nova-blue dark:text-nova-gold">
                {ROLE_LABELS[m.role]}
                {m.staffTitle ? ` · ${m.staffTitle}` : ""}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Search & Assign */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-nova-navy/40 dark:text-white/40" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sherikni ismi, emaili yoki sinfi bo'yicha qidiring..."
            className="w-full rounded-2xl border border-nova-navy/15 bg-white py-2.5 pl-10 pr-4 text-sm text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#101B32] dark:text-white"
          />
        </div>

        <div className="space-y-2.5">
          {filteredProfiles.map((p) => {
            const isSelf = p.id === user?.id;
            const currentRole = draftRoles[p.id] ?? p.role;
            const currentTitle =
              draftTitles[p.id] !== undefined
                ? draftTitles[p.id]
                : p.staffTitle || "";

            return (
              <div
                key={p.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-nova-navy/10 bg-white p-4 dark:border-white/10 dark:bg-[#101B32] md:flex-row md:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-nova-navy dark:text-white">
                      {p.fullName}
                    </span>
                    <span className="rounded-full bg-nova-navy/[0.06] px-2 py-0.5 text-[10px] font-bold text-nova-navy/70 dark:bg-white/10 dark:text-white/70">
                      {p.grade}-sinf
                    </span>
                    {isStaffRole(p.role) && (
                      <span className="rounded-full bg-nova-blue/10 px-2 py-0.5 text-[10px] font-bold text-nova-blue dark:bg-nova-gold/20 dark:text-nova-gold">
                        {ROLE_LABELS[p.role]}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-nova-navy/55 dark:text-white/55">
                    {p.email}
                  </p>
                </div>

                {isSelf ? (
                  <span className="text-xs font-bold text-nova-blue dark:text-nova-gold">
                    Siz (Bosh Admin)
                  </span>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={currentRole}
                      onChange={(e) =>
                        setDraftRoles((prev) => ({
                          ...prev,
                          [p.id]: e.target.value as UserRole,
                        }))
                      }
                      className="rounded-xl border border-nova-navy/15 bg-white px-2.5 py-2 text-xs font-semibold text-nova-navy dark:border-white/15 dark:bg-[#0B1325] dark:text-white"
                    >
                      <option value="student">O&apos;quvchi (oddiy)</option>
                      <option value="exam_manager">Olimpiada mas&apos;uli</option>
                      <option value="mentor">Mentor</option>
                      <option value="content_manager">Media / Kontent mas&apos;uli</option>
                      <option value="coordinator">Koordinator</option>
                      <option value="admin">Bosh Admin</option>
                    </select>

                    {isStaffRole(currentRole) && (
                      <input
                        type="text"
                        value={currentTitle}
                        onChange={(e) =>
                          setDraftTitles((prev) => ({
                            ...prev,
                            [p.id]: e.target.value,
                          }))
                        }
                        placeholder="Lavozim (masalan: Matematika mentori)"
                        className="w-48 rounded-xl border border-nova-navy/15 bg-white px-3 py-2 text-xs text-nova-navy outline-none focus:border-nova-blue dark:border-white/15 dark:bg-[#0B1325] dark:text-white"
                      />
                    )}

                    <button
                      type="button"
                      disabled={savingId === p.id}
                      onClick={() => handleSave(p)}
                      className="inline-flex items-center gap-1 rounded-xl bg-nova-blue px-3.5 py-2 text-xs font-bold text-white hover:bg-nova-blue/90 disabled:opacity-60 dark:bg-nova-gold dark:text-nova-navy"
                    >
                      <Check className="h-3.5 w-3.5" />
                      {savingId === p.id ? "..." : "Saqlash"}
                    </button>

                    {feedback[p.id] && (
                      <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                        {feedback[p.id]}
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
