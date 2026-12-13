"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase/client";
import type { SubjectSlug } from "@/types";

export type UserRole = "student" | "member" | "admin";
export type MembershipStatus = "not_applied" | "pending" | "approved" | "rejected";

export interface NovaUser {
  id: string;
  fullName: string;
  email: string;
  grade: string;
  primarySubject: SubjectSlug;
  role: UserRole;
  membershipStatus: MembershipStatus;
}

export interface ProfileSummary {
  id: string;
  fullName: string;
  email: string;
  grade: string;
  role: UserRole;
}

export interface OlympiadRegistration {
  id: string;
  olympiadId: string;
  olympiadTitle: string;
  subjectSlug: SubjectSlug;
  gradeCategory: string;
  registeredAt: string;
}

export interface MembershipApplication {
  id: string;
  userId: string;
  fullName: string;
  email: string;
  grade: string;
  primarySubject: SubjectSlug;
  motivation: string;
  status: "pending" | "approved" | "rejected";
  submittedAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  category: "Olympiad" | "Research" | "Events" | "General";
  body: string;
  createdAt: string;
  isSample?: boolean;
}

export interface CertificateItem {
  id: string;
  userId: string;
  recipientName: string;
  title: string;
  category: "Olympiad" | "Research" | "Membership" | "Event";
  issuedDate: string;
  verificationCode: string;
  fileUrl?: string | null;
}

export interface LiveOlympiadItem {
  id: string;
  title: string;
  subjectSlug: SubjectSlug;
  gradeCategory: string;
  scheduleLabel: string;
  deadlineLabel: string;
  formatLabel: string;
  description: string;
  status: "Ochiq" | "Tayyorlanmoqda" | "Yakunlangan";
  createdAt: string;
}

export interface CalendarItem {
  id: string;
  title: string;
  category: "Olimpiada" | "Imtihon" | "Xalqaro tanlov" | "NOVA tadbiri";
  eventDate: string; // YYYY-MM-DD
  deadlineDate?: string | null; // YYYY-MM-DD
  linkUrl?: string | null;
  note: string;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: NovaUser | null;
  loading: boolean;
  isLiveBackend: boolean;
  profiles: ProfileSummary[];
  registrations: OlympiadRegistration[];
  applications: MembershipApplication[];
  announcements: AnnouncementItem[];
  certificates: CertificateItem[];
  olympiads: LiveOlympiadItem[];
  calendarItems: CalendarItem[];
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (params: {
    fullName: string;
    email: string;
    password: string;
    grade: string;
    primarySubject: SubjectSlug;
  }) => Promise<AuthResult>;
  signInDemo: (role: "student" | "admin") => void;
  signOut: () => Promise<void>;
  updateProfile: (patch: {
    fullName?: string;
    grade?: string;
    primarySubject?: SubjectSlug;
  }) => Promise<void>;
  registerOlympiad: (item: {
    olympiadId: string;
    olympiadTitle: string;
    subjectSlug: SubjectSlug;
    gradeCategory: string;
  }) => Promise<AuthResult>;
  unregisterOlympiad: (olympiadId: string) => Promise<void>;
  submitMembershipApplication: (params: {
    fullName: string;
    grade: string;
    primarySubject: SubjectSlug;
    motivation: string;
  }) => Promise<AuthResult>;
  reviewMembershipApplication: (
    appId: string,
    decision: "approved" | "rejected"
  ) => Promise<void>;
  publishAnnouncement: (params: {
    title: string;
    category: AnnouncementItem["category"];
    body: string;
  }) => Promise<void>;
  deleteAnnouncement: (id: string) => Promise<void>;
  issueCertificate: (params: {
    userId: string;
    recipientName: string;
    title: string;
    category: CertificateItem["category"];
    pdfFile?: File | null;
  }) => Promise<AuthResult>;
  deleteCertificate: (id: string) => Promise<void>;
  verifyCertificate: (code: string) => Promise<CertificateItem | null>;
  createOlympiad: (params: {
    title: string;
    subjectSlug: SubjectSlug;
    gradeCategory: string;
    scheduleLabel: string;
    deadlineLabel: string;
    formatLabel: string;
    description: string;
    status: LiveOlympiadItem["status"];
  }) => Promise<AuthResult>;
  deleteOlympiad: (id: string) => Promise<void>;
  createCalendarItem: (params: {
    title: string;
    category: CalendarItem["category"];
    eventDate: string;
    deadlineDate?: string;
    linkUrl?: string;
    note: string;
  }) => Promise<AuthResult>;
  deleteCalendarItem: (id: string) => Promise<void>;
}

const STORAGE_KEYS = {
  user: "nova_v4_demo_user",
  regs: "nova_v4_demo_regs",
  apps: "nova_v4_demo_apps",
  announcements: "nova_v4_demo_announcements",
  certs: "nova_v5_demo_certs",
  olympiads: "nova_v6_demo_olympiads",
  calendar: "nova_v7_demo_calendar",
};

const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "ann-welcome",
    title: "Welcome to NOVA Science & Olympiad Society Portal",
    category: "General",
    body: "Explore Grades 5–11 curricula across Mathematics, Physics, English, and Programming. Official olympiad dates and results are published once verified by the Olympiad Committee.",
    createdAt: "Sample • Current Season",
    isSample: true,
  },
  {
    id: "ann-research",
    title: "Faculty-Mentored Research Track Open for Proposals",
    category: "Research",
    body: "Students interested in scientific papers, computational physics simulations, or AI prototypes may outline a project proposal through the Research & Innovation division.",
    createdAt: "Sample • Academic Cycle",
    isSample: true,
  },
];

const AuthContext = createContext<AuthContextValue | null>(null);

function safeReadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWriteJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function generateVerificationCode(): string {
  const year = new Date().getFullYear();
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NOVA-${year}-${suffix}`;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<NovaUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState<ProfileSummary[]>([]);
  const [registrations, setRegistrations] = useState<OlympiadRegistration[]>([]);
  const [applications, setApplications] = useState<MembershipApplication[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [certificates, setCertificates] = useState<CertificateItem[]>([]);
  const [olympiads, setOlympiads] = useState<LiveOlympiadItem[]>([]);
  const [calendarItems, setCalendarItems] = useState<CalendarItem[]>([]);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          // Load public olympiads, announcements & exam calendar for everyone (even guests)
          const [
            { data: publicOlympiads },
            { data: publicAnns },
            { data: publicCal },
          ] = await Promise.all([
            supabase
              .from("olympiads")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase
              .from("announcements")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase
              .from("exam_calendar")
              .select("*")
              .order("event_date", { ascending: true }),
          ]);

          if (active && publicOlympiads) {
            setOlympiads(
              publicOlympiads.map((o) => ({
                id: o.id,
                title: o.title,
                subjectSlug: (o.subject_slug as SubjectSlug) || "mathematics",
                gradeCategory: o.grade_category || "5–11",
                scheduleLabel: o.schedule_label || "",
                deadlineLabel: o.deadline_label || "",
                formatLabel: o.format_label || "",
                description: o.description || "",
                status:
                  (o.status as LiveOlympiadItem["status"]) || "Ochiq",
                createdAt: new Date(o.created_at).toLocaleDateString(),
              }))
            );
          }

          if (active && publicAnns) {
            setAnnouncements(
              publicAnns.map((n) => ({
                id: n.id,
                title: n.title,
                category: n.category,
                body: n.body,
                createdAt: new Date(n.created_at).toLocaleDateString(),
              }))
            );
          }

          if (active && publicCal) {
            setCalendarItems(
              publicCal.map((c) => ({
                id: c.id,
                title: c.title,
                category: (c.category as CalendarItem["category"]) || "Olimpiada",
                eventDate: c.event_date,
                deadlineDate: c.deadline_date || null,
                linkUrl: c.link_url || null,
                note: c.note || "",
              }))
            );
          }

          const { data: sessionData } = await supabase.auth.getSession();
          const authUser = sessionData.session?.user;
          if (authUser && active) {
            const { data: profile } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", authUser.id)
              .single();

            const role = (profile?.role as UserRole) || "student";
            setUser({
              id: authUser.id,
              fullName:
                profile?.full_name ||
                (authUser.user_metadata?.full_name as string) ||
                authUser.email?.split("@")[0] ||
                "NOVA Student",
              email: authUser.email || "",
              grade: profile?.grade || "10",
              primarySubject:
                (profile?.primary_subject as SubjectSlug) || "mathematics",
              role,
              membershipStatus:
                (profile?.membership_status as MembershipStatus) ||
                "not_applied",
            });

            const certQuery =
              role === "admin"
                ? supabase
                    .from("certificates")
                    .select("*")
                    .order("created_at", { ascending: false })
                : supabase
                    .from("certificates")
                    .select("*")
                    .eq("user_id", authUser.id)
                    .order("created_at", { ascending: false });

            const [
              { data: regs },
              { data: apps },
              { data: anns },
              { data: certs },
              { data: allProfiles },
            ] = await Promise.all([
              supabase
                .from("olympiad_registrations")
                .select("*")
                .eq("user_id", authUser.id)
                .order("created_at", { ascending: false }),
              supabase
                .from("membership_applications")
                .select("*")
                .order("created_at", { ascending: false }),
              supabase
                .from("announcements")
                .select("*")
                .order("created_at", { ascending: false }),
              certQuery,
              role === "admin"
                ? supabase
                    .from("profiles")
                    .select("id, full_name, email, grade, role")
                    .order("created_at", { ascending: false })
                : Promise.resolve({ data: null }),
            ]);

            if (active && regs) {
              setRegistrations(
                regs.map((r) => ({
                  id: r.id,
                  olympiadId: r.olympiad_id,
                  olympiadTitle: r.olympiad_title,
                  subjectSlug: r.subject_slug as SubjectSlug,
                  gradeCategory: r.grade_category,
                  registeredAt: new Date(r.created_at).toLocaleDateString(),
                }))
              );
            }
            if (active && apps) {
              setApplications(
                apps.map((a) => ({
                  id: a.id,
                  userId: a.user_id,
                  fullName: a.full_name,
                  email: "",
                  grade: a.grade,
                  primarySubject: a.primary_subject as SubjectSlug,
                  motivation: a.motivation,
                  status: a.status,
                  submittedAt: new Date(a.created_at).toLocaleDateString(),
                }))
              );
            }
            if (active && anns && anns.length > 0) {
              setAnnouncements(
                anns.map((n) => ({
                  id: n.id,
                  title: n.title,
                  category: n.category,
                  body: n.body,
                  createdAt: new Date(n.created_at).toLocaleDateString(),
                }))
              );
            }
            if (active && certs) {
              setCertificates(
                certs.map((c) => ({
                  id: c.id,
                  userId: c.user_id,
                  recipientName: c.recipient_name || profile?.full_name || "NOVA Student",
                  title: c.title,
                  category: (c.category as CertificateItem["category"]) || "Olympiad",
                  issuedDate: c.issued_date,
                  verificationCode: c.verification_code,
                  fileUrl: c.file_url || null,
                }))
              );
            }
            if (active && allProfiles) {
              setProfiles(
                allProfiles.map((p) => ({
                  id: p.id,
                  fullName: p.full_name,
                  email: p.email,
                  grade: p.grade || "10",
                  role: (p.role as UserRole) || "student",
                }))
              );
            }
          }
        } catch {
          // Graceful fallback
        } finally {
          if (active) setLoading(false);
        }
        return;
      }

      // Interactive Preview Mode (localStorage)
      if (active) {
        const storedUser = safeReadJSON<NovaUser | null>(STORAGE_KEYS.user, null);
        const storedRegs = safeReadJSON<OlympiadRegistration[]>(
          STORAGE_KEYS.regs,
          []
        );
        const storedApps = safeReadJSON<MembershipApplication[]>(
          STORAGE_KEYS.apps,
          []
        );
        const storedAnns = safeReadJSON<AnnouncementItem[]>(
          STORAGE_KEYS.announcements,
          DEFAULT_ANNOUNCEMENTS
        );
        const storedCerts = safeReadJSON<CertificateItem[]>(
          STORAGE_KEYS.certs,
          []
        );
        const storedOlympiads = safeReadJSON<LiveOlympiadItem[]>(
          STORAGE_KEYS.olympiads,
          []
        );
        const storedCalendar = safeReadJSON<CalendarItem[]>(
          STORAGE_KEYS.calendar,
          []
        );
        setUser(storedUser);
        setRegistrations(storedRegs);
        setApplications(storedApps);
        setAnnouncements(storedAnns);
        setCertificates(storedCerts);
        setOlympiads(storedOlympiads);
        setCalendarItems(storedCalendar);
        setProfiles([
          {
            id: "demo-student",
            fullName: "NOVA Student (Preview)",
            email: "student@nova-society.preview",
            grade: "10",
            role: "student",
          },
        ]);
        setLoading(false);
      }
    }

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail || !password) {
        return { ok: false, error: "Please enter both email and password." };
      }

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (error || !data.user) {
          return { ok: false, error: error?.message || "Sign in failed." };
        }
        const { data: profile } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", data.user.id)
          .single();

        setUser({
          id: data.user.id,
          fullName: profile?.full_name || cleanEmail.split("@")[0],
          email: cleanEmail,
          grade: profile?.grade || "10",
          primarySubject:
            (profile?.primary_subject as SubjectSlug) || "mathematics",
          role: (profile?.role as UserRole) || "student",
          membershipStatus:
            (profile?.membership_status as MembershipStatus) || "not_applied",
        });
        return { ok: true };
      }

      const isAdminEmail = cleanEmail.startsWith("admin");
      const previewUser: NovaUser = {
        id: isAdminEmail ? "demo-admin" : "demo-student",
        fullName: isAdminEmail ? "NOVA Admin Preview" : cleanEmail.split("@")[0],
        email: cleanEmail,
        grade: "10",
        primarySubject: "mathematics",
        role: isAdminEmail ? "admin" : "student",
        membershipStatus: "not_applied",
      };
      setUser(previewUser);
      safeWriteJSON(STORAGE_KEYS.user, previewUser);
      return { ok: true };
    },
    []
  );

  const signUp = useCallback(
    async (params: {
      fullName: string;
      email: string;
      password: string;
      grade: string;
      primarySubject: SubjectSlug;
    }): Promise<AuthResult> => {
      const cleanEmail = params.email.trim().toLowerCase();
      if (!params.fullName.trim() || !cleanEmail || params.password.length < 6) {
        return {
          ok: false,
          error: "Enter your full name, valid email, and a 6+ character password.",
        };
      }

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password: params.password,
          options: {
            data: {
              full_name: params.fullName.trim(),
              grade: params.grade,
              primary_subject: params.primarySubject,
            },
          },
        });
        if (error) {
          return { ok: false, error: error.message };
        }
        if (data.user) {
          setUser({
            id: data.user.id,
            fullName: params.fullName.trim(),
            email: cleanEmail,
            grade: params.grade,
            primarySubject: params.primarySubject,
            role: "student",
            membershipStatus: "not_applied",
          });
        }
        return { ok: true };
      }

      const previewUser: NovaUser = {
        id: `demo-${Date.now()}`,
        fullName: params.fullName.trim(),
        email: cleanEmail,
        grade: params.grade,
        primarySubject: params.primarySubject,
        role: "student",
        membershipStatus: "not_applied",
      };
      setUser(previewUser);
      safeWriteJSON(STORAGE_KEYS.user, previewUser);
      return { ok: true };
    },
    []
  );

  const signInDemo = useCallback((role: "student" | "admin") => {
    const existingApps = safeReadJSON<MembershipApplication[]>(
      STORAGE_KEYS.apps,
      []
    );
    const matchingApp = existingApps.find((a) => a.userId === "demo-student");
    const demoUser: NovaUser =
      role === "admin"
        ? {
            id: "demo-admin",
            fullName: "NOVA Admin (Preview)",
            email: "admin@nova-society.preview",
            grade: "11",
            primarySubject: "programming",
            role: "admin",
            membershipStatus: "approved",
          }
        : {
            id: "demo-student",
            fullName: "NOVA Student (Preview)",
            email: "student@nova-society.preview",
            grade: "10",
            primarySubject: "mathematics",
            role: matchingApp?.status === "approved" ? "member" : "student",
            membershipStatus: matchingApp?.status || "not_applied",
          };
    setUser(demoUser);
    safeWriteJSON(STORAGE_KEYS.user, demoUser);
  }, []);

  const signOut = useCallback(async () => {
    const supabase = getSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // Ignore
    }
  }, []);

  const updateProfile = useCallback(
    async (patch: {
      fullName?: string;
      grade?: string;
      primarySubject?: SubjectSlug;
    }) => {
      if (!user) return;
      const updated: NovaUser = {
        ...user,
        fullName: patch.fullName?.trim() || user.fullName,
        grade: patch.grade || user.grade,
        primarySubject: patch.primarySubject || user.primarySubject,
      };
      setUser(updated);

      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from("profiles")
          .update({
            full_name: updated.fullName,
            grade: updated.grade,
            primary_subject: updated.primarySubject,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id);
      } else {
        safeWriteJSON(STORAGE_KEYS.user, updated);
      }
    },
    [user]
  );

  const registerOlympiad = useCallback(
    async (item: {
      olympiadId: string;
      olympiadTitle: string;
      subjectSlug: SubjectSlug;
      gradeCategory: string;
    }): Promise<AuthResult> => {
      if (!user) {
        return { ok: false, error: "Please sign in first to register." };
      }
      if (registrations.some((r) => r.olympiadId === item.olympiadId)) {
        return { ok: true };
      }
      const nextReg: OlympiadRegistration = {
        id: `reg-${Date.now()}`,
        olympiadId: item.olympiadId,
        olympiadTitle: item.olympiadTitle,
        subjectSlug: item.subjectSlug,
        gradeCategory: item.gradeCategory,
        registeredAt: new Date().toLocaleDateString(),
      };
      const nextList = [nextReg, ...registrations];
      setRegistrations(nextList);

      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from("olympiad_registrations").insert({
          user_id: user.id,
          olympiad_id: item.olympiadId,
          olympiad_title: item.olympiadTitle,
          subject_slug: item.subjectSlug,
          grade_category: item.gradeCategory,
        });
        if (error) return { ok: false, error: error.message };
      } else {
        safeWriteJSON(STORAGE_KEYS.regs, nextList);
      }
      return { ok: true };
    },
    [user, registrations]
  );

  const unregisterOlympiad = useCallback(
    async (olympiadId: string) => {
      const nextList = registrations.filter((r) => r.olympiadId !== olympiadId);
      setRegistrations(nextList);
      const supabase = getSupabaseClient();
      if (supabase && user) {
        await supabase
          .from("olympiad_registrations")
          .delete()
          .eq("user_id", user.id)
          .eq("olympiad_id", olympiadId);
      } else {
        safeWriteJSON(STORAGE_KEYS.regs, nextList);
      }
    },
    [registrations, user]
  );

  const submitMembershipApplication = useCallback(
    async (params: {
      fullName: string;
      grade: string;
      primarySubject: SubjectSlug;
      motivation: string;
    }): Promise<AuthResult> => {
      const applicantId = user?.id || "demo-student";
      const applicantEmail = user?.email || "applicant@nova-society.preview";

      const newApp: MembershipApplication = {
        id: `app-${Date.now()}`,
        userId: applicantId,
        fullName: params.fullName.trim(),
        email: applicantEmail,
        grade: params.grade,
        primarySubject: params.primarySubject,
        motivation: params.motivation.trim(),
        status: "pending",
        submittedAt: new Date().toLocaleDateString(),
      };

      const nextApps = [newApp, ...applications];
      setApplications(nextApps);

      if (user) {
        const nextUser: NovaUser = {
          ...user,
          membershipStatus: "pending",
        };
        setUser(nextUser);
        if (!isSupabaseConfigured) {
          safeWriteJSON(STORAGE_KEYS.user, nextUser);
        }
      }

      const supabase = getSupabaseClient();
      if (supabase && user) {
        const { error } = await supabase.from("membership_applications").insert({
          user_id: user.id,
          full_name: newApp.fullName,
          grade: newApp.grade,
          primary_subject: newApp.primarySubject,
          motivation: newApp.motivation,
        });
        if (!error) {
          await supabase
            .from("profiles")
            .update({ membership_status: "pending" })
            .eq("id", user.id);
        }
      } else {
        safeWriteJSON(STORAGE_KEYS.apps, nextApps);
      }

      return { ok: true };
    },
    [user, applications]
  );

  const reviewMembershipApplication = useCallback(
    async (appId: string, decision: "approved" | "rejected") => {
      const target = applications.find((a) => a.id === appId);
      const nextApps = applications.map((a) =>
        a.id === appId ? { ...a, status: decision } : a
      );
      setApplications(nextApps);

      if (user && target && target.userId === user.id) {
        const nextUser: NovaUser = {
          ...user,
          membershipStatus: decision,
          role:
            decision === "approved" && user.role !== "admin"
              ? "member"
              : user.role,
        };
        setUser(nextUser);
        if (!isSupabaseConfigured) safeWriteJSON(STORAGE_KEYS.user, nextUser);
      }

      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from("membership_applications")
          .update({ status: decision, reviewed_at: new Date().toISOString() })
          .eq("id", appId);
        if (target) {
          await supabase
            .from("profiles")
            .update({
              membership_status: decision,
              ...(decision === "approved" ? { role: "member" } : {}),
            })
            .eq("id", target.userId);
        }
      } else {
        safeWriteJSON(STORAGE_KEYS.apps, nextApps);
      }
    },
    [applications, user]
  );

  const publishAnnouncement = useCallback(
    async (params: {
      title: string;
      category: AnnouncementItem["category"];
      body: string;
    }) => {
      const nextAnn: AnnouncementItem = {
        id: `ann-${Date.now()}`,
        title: params.title.trim(),
        category: params.category,
        body: params.body.trim(),
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [nextAnn, ...announcements];
      setAnnouncements(nextList);

      const supabase = getSupabaseClient();
      if (supabase && user) {
        await supabase.from("announcements").insert({
          title: nextAnn.title,
          category: nextAnn.category,
          body: nextAnn.body,
          author_id: user.id,
        });
      } else {
        safeWriteJSON(STORAGE_KEYS.announcements, nextList);
      }
    },
    [announcements, user]
  );

  const deleteAnnouncement = useCallback(
    async (id: string) => {
      const nextList = announcements.filter((a) => a.id !== id);
      setAnnouncements(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("announcements").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.announcements, nextList);
      }
    },
    [announcements]
  );

  const issueCertificate = useCallback(
    async (params: {
      userId: string;
      recipientName: string;
      title: string;
      category: CertificateItem["category"];
      pdfFile?: File | null;
    }): Promise<AuthResult> => {
      const verificationCode = generateVerificationCode();
      const issuedDate = new Date().toISOString().slice(0, 10);
      let uploadedFileUrl: string | null = null;

      const supabase = getSupabaseClient();
      if (supabase) {
        if (params.pdfFile) {
          const safeFileName = `${verificationCode}-${params.pdfFile.name.replace(
            /[^a-zA-Z0-9._-]/g,
            "_"
          )}`;
          const { error: uploadError } = await supabase.storage
            .from("certificates")
            .upload(safeFileName, params.pdfFile, {
              contentType: "application/pdf",
              upsert: true,
            });
          if (uploadError) {
            return {
              ok: false,
              error: `PDF upload failed: ${uploadError.message}`,
            };
          }
          const { data: pubData } = supabase.storage
            .from("certificates")
            .getPublicUrl(safeFileName);
          uploadedFileUrl = pubData.publicUrl;
        }

        const { data: inserted, error } = await supabase
          .from("certificates")
          .insert({
            user_id: params.userId,
            recipient_name: params.recipientName.trim(),
            title: params.title.trim(),
            category: params.category,
            issued_date: issuedDate,
            verification_code: verificationCode,
            file_url: uploadedFileUrl,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }

        const nextCert: CertificateItem = {
          id: inserted.id,
          userId: inserted.user_id,
          recipientName: inserted.recipient_name || params.recipientName.trim(),
          title: inserted.title,
          category: inserted.category as CertificateItem["category"],
          issuedDate: inserted.issued_date,
          verificationCode: inserted.verification_code,
          fileUrl: inserted.file_url || null,
        };
        setCertificates((prev) => [nextCert, ...prev]);
        return { ok: true };
      }

      // Preview Mode
      if (params.pdfFile) {
        uploadedFileUrl = URL.createObjectURL(params.pdfFile);
      }
      const nextCert: CertificateItem = {
        id: `cert-${Date.now()}`,
        userId: params.userId || "demo-student",
        recipientName: params.recipientName.trim(),
        title: params.title.trim(),
        category: params.category,
        issuedDate,
        verificationCode,
        fileUrl: uploadedFileUrl,
      };
      const nextList = [nextCert, ...certificates];
      setCertificates(nextList);
      safeWriteJSON(STORAGE_KEYS.certs, nextList);
      return { ok: true };
    },
    [certificates]
  );

  const deleteCertificate = useCallback(
    async (id: string) => {
      const nextList = certificates.filter((c) => c.id !== id);
      setCertificates(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("certificates").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.certs, nextList);
      }
    },
    [certificates]
  );

  const verifyCertificate = useCallback(
    async (code: string): Promise<CertificateItem | null> => {
      const normalized = code.trim().toUpperCase();
      if (!normalized) return null;

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("certificates")
          .select("*")
          .eq("verification_code", normalized)
          .single();
        if (error || !data) return null;
        return {
          id: data.id,
          userId: data.user_id,
          recipientName: data.recipient_name || "NOVA Student",
          title: data.title,
          category: (data.category as CertificateItem["category"]) || "Olympiad",
          issuedDate: data.issued_date,
          verificationCode: data.verification_code,
          fileUrl: data.file_url || null,
        };
      }

      const found = certificates.find(
        (c) => c.verificationCode.toUpperCase() === normalized
      );
      return found || null;
    },
    [certificates]
  );

  const createOlympiad = useCallback(
    async (params: {
      title: string;
      subjectSlug: SubjectSlug;
      gradeCategory: string;
      scheduleLabel: string;
      deadlineLabel: string;
      formatLabel: string;
      description: string;
      status: LiveOlympiadItem["status"];
    }): Promise<AuthResult> => {
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("olympiads")
          .insert({
            title: params.title.trim(),
            subject_slug: params.subjectSlug,
            grade_category: params.gradeCategory.trim(),
            schedule_label: params.scheduleLabel.trim(),
            deadline_label: params.deadlineLabel.trim(),
            format_label: params.formatLabel.trim(),
            description: params.description.trim(),
            status: params.status,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }

        const nextItem: LiveOlympiadItem = {
          id: data.id,
          title: data.title,
          subjectSlug: (data.subject_slug as SubjectSlug) || "mathematics",
          gradeCategory: data.grade_category,
          scheduleLabel: data.schedule_label,
          deadlineLabel: data.deadline_label,
          formatLabel: data.format_label,
          description: data.description,
          status: (data.status as LiveOlympiadItem["status"]) || "Ochiq",
          createdAt: new Date(data.created_at).toLocaleDateString(),
        };
        setOlympiads((prev) => [nextItem, ...prev]);
        return { ok: true };
      }

      const nextItem: LiveOlympiadItem = {
        id: `oly-${Date.now()}`,
        title: params.title.trim(),
        subjectSlug: params.subjectSlug,
        gradeCategory: params.gradeCategory.trim(),
        scheduleLabel: params.scheduleLabel.trim(),
        deadlineLabel: params.deadlineLabel.trim(),
        formatLabel: params.formatLabel.trim(),
        description: params.description.trim(),
        status: params.status,
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [nextItem, ...olympiads];
      setOlympiads(nextList);
      safeWriteJSON(STORAGE_KEYS.olympiads, nextList);
      return { ok: true };
    },
    [olympiads]
  );

  const deleteOlympiad = useCallback(
    async (id: string) => {
      const nextList = olympiads.filter((o) => o.id !== id);
      setOlympiads(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("olympiads").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.olympiads, nextList);
      }
    },
    [olympiads]
  );

  const createCalendarItem = useCallback(
    async (params: {
      title: string;
      category: CalendarItem["category"];
      eventDate: string;
      deadlineDate?: string;
      linkUrl?: string;
      note: string;
    }): Promise<AuthResult> => {
      const supabase = getSupabaseClient();
      const cleanLink = params.linkUrl?.trim() || null;
      const cleanDeadline = params.deadlineDate?.trim() || null;

      if (supabase) {
        const { data, error } = await supabase
          .from("exam_calendar")
          .insert({
            title: params.title.trim(),
            category: params.category,
            event_date: params.eventDate,
            deadline_date: cleanDeadline,
            link_url: cleanLink,
            note: params.note.trim(),
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }

        const nextItem: CalendarItem = {
          id: data.id,
          title: data.title,
          category: (data.category as CalendarItem["category"]) || "Olimpiada",
          eventDate: data.event_date,
          deadlineDate: data.deadline_date || null,
          linkUrl: data.link_url || null,
          note: data.note || "",
        };
        setCalendarItems((prev) =>
          [...prev, nextItem].sort((a, b) =>
            a.eventDate.localeCompare(b.eventDate)
          )
        );
        return { ok: true };
      }

      const nextItem: CalendarItem = {
        id: `cal-${Date.now()}`,
        title: params.title.trim(),
        category: params.category,
        eventDate: params.eventDate,
        deadlineDate: cleanDeadline,
        linkUrl: cleanLink,
        note: params.note.trim(),
      };
      const nextList = [...calendarItems, nextItem].sort((a, b) =>
        a.eventDate.localeCompare(b.eventDate)
      );
      setCalendarItems(nextList);
      safeWriteJSON(STORAGE_KEYS.calendar, nextList);
      return { ok: true };
    },
    [calendarItems]
  );

  const deleteCalendarItem = useCallback(
    async (id: string) => {
      const nextList = calendarItems.filter((c) => c.id !== id);
      setCalendarItems(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("exam_calendar").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.calendar, nextList);
      }
    },
    [calendarItems]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isLiveBackend: isSupabaseConfigured,
        profiles,
        registrations,
        applications,
        announcements,
        certificates,
        olympiads,
        calendarItems,
        signIn,
        signUp,
        signInDemo,
        signOut,
        updateProfile,
        registerOlympiad,
        unregisterOlympiad,
        submitMembershipApplication,
        reviewMembershipApplication,
        publishAnnouncement,
        deleteAnnouncement,
        issueCertificate,
        deleteCertificate,
        verifyCertificate,
        createOlympiad,
        deleteOlympiad,
        createCalendarItem,
        deleteCalendarItem,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
