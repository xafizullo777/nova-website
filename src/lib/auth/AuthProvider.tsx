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

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: NovaUser | null;
  loading: boolean;
  isLiveBackend: boolean;
  registrations: OlympiadRegistration[];
  applications: MembershipApplication[];
  announcements: AnnouncementItem[];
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
}

const STORAGE_KEYS = {
  user: "nova_v4_demo_user",
  regs: "nova_v4_demo_regs",
  apps: "nova_v4_demo_apps",
  announcements: "nova_v4_demo_announcements",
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

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<NovaUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [registrations, setRegistrations] = useState<OlympiadRegistration[]>([]);
  const [applications, setApplications] = useState<MembershipApplication[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(
    DEFAULT_ANNOUNCEMENTS
  );

  // Hydrate initial state (Supabase if configured, else localStorage preview)
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const supabase = getSupabaseClient();
      if (supabase) {
        try {
          const { data: sessionData } = await supabase.auth.getSession();
          const authUser = sessionData.session?.user;
          if (authUser && active) {
            const { data: profile } = await supabase
              .from("profiles")
              .select("*")
              .eq("id", authUser.id)
              .single();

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
              role: (profile?.role as UserRole) || "student",
              membershipStatus:
                (profile?.membership_status as MembershipStatus) ||
                "not_applied",
            });

            const [{ data: regs }, { data: apps }, { data: anns }] =
              await Promise.all([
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
        setUser(storedUser);
        setRegistrations(storedRegs);
        setApplications(storedApps);
        setAnnouncements(storedAnns);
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

      // Preview Mode sign-in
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
          role: decision === "approved" && user.role !== "admin" ? "member" : user.role,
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

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isLiveBackend: isSupabaseConfigured,
        registrations,
        applications,
        announcements,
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
