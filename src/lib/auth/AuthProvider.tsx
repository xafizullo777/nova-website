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
import {
  isChallengeAnswerCorrect,
  evaluateExamAnswers,
} from "@/lib/exams/scoring";

import { isStaffRole, type UserRole } from "@/lib/auth/roles";
export type { UserRole };
export type MembershipStatus = "not_applied" | "pending" | "approved" | "rejected";

export interface NovaUser {
  id: string;
  fullName: string;
  email: string;
  grade: string;
  primarySubject: SubjectSlug;
  role: UserRole;
  staffTitle?: string | null;
  membershipStatus: MembershipStatus;
}

export interface ProfileSummary {
  id: string;
  fullName: string;
  email: string;
  grade: string;
  primarySubject?: SubjectSlug;
  role: UserRole;
  staffTitle?: string | null;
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

export type SatQuestionType = "mcq" | "short_answer";
export type SatAnswerValue = number | string;

export interface SatQuestion {
  id: string;
  type?: SatQuestionType; // defaults to "mcq"
  prompt: string;
  options?: [string, string, string, string]; // required for "mcq"
  correctIndex?: number; // 0=A, 1=B, 2=C, 3=D (for "mcq")
  correctAnswer?: string; // primary answer for "short_answer" (supports "|" aliases)
  acceptedAnswers?: string[]; // optional additional accepted answers
  points?: number; // defaults to 1 (supports 0.9, 1.5, 2.6, etc.)
  imageUrl?: string; // optional geometry diagram or photo
  explanation?: string;
}

export interface LessonItem {
  id: string;
  title: string;
  subjectSlug: SubjectSlug;
  gradeCategory: string;
  category: "Video dars" | "Video yechim" | "Konspekt / Rasm";
  videoUrl?: string | null;
  imageUrl?: string | null;
  description: string;
  createdAt: string;
}

export interface SatExam {
  id: string;
  title: string;
  subjectSlug: SubjectSlug;
  gradeCategory: string;
  durationMinutes: number;
  maxTabSwitches: number; // 1 = instant kick, 2 = 1 warning then kick
  linkedOlympiadId?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  accessCode?: string | null;
  revealAnswers: boolean;
  revealDelayMinutes: number; // default 60 (1 hour after endsAt)
  shuffleQuestions: boolean;
  requireApprovedMember: boolean;
  requireWhitelist: boolean;
  allowedUserIds: string[];
  questions: SatQuestion[];
  isActive: boolean;
  createdAt: string;
}

export interface SatAttempt {
  id: string;
  examId: string;
  userId: string;
  studentName: string;
  studentGrade: string;
  answers: Record<string, SatAnswerValue>;
  score: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  tabSwitches: number;
  terminatedByAnticheat: boolean;
  submittedAt: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  subjectSlug: SubjectSlug;
  gradeCategory: string;
  prompt: string;
  imageUrl?: string | null;
  acceptedAnswers: string[];
  points: number;
  hint?: string | null;
  explanation?: string | null;
  isActive: boolean;
  endsAt?: string | null;
  createdAt: string;
}

export interface ChallengeSubmission {
  id: string;
  challengeId: string;
  userId: string;
  studentName: string;
  studentGrade: string;
  answer: string;
  isCorrect: boolean;
  pointsAwarded: number;
  createdAt: string;
}

export interface LeaderboardExamScore {
  examId: string;
  userId: string;
  studentName: string;
  studentGrade: string;
  score: number;
  weightedScore: number;
  totalQuestions: number;
  timeSpentSeconds: number;
  submittedAt: string;
}

export interface LeaderboardChallengeScore {
  challengeId: string;
  userId: string;
  studentName: string;
  studentGrade: string;
  isCorrect: boolean;
  pointsAwarded: number;
  createdAt: string;
}

export interface ResearchProjectItem {
  id: string;
  title: string;
  category: "Ilmiy loyiha" | "Maqola" | "IT & AI" | "Taqdimot";
  subjectSlug: SubjectSlug;
  authorId?: string | null;
  authorName: string;
  authorGrade: string;
  summary: string;
  linkUrl?: string | null;
  imageUrl?: string | null;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export interface PublicTeamMember {
  id: string;
  fullName: string;
  grade: string;
  primarySubject: SubjectSlug;
  role: UserRole;
  staffTitle?: string | null;
}

export interface StaffMessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  senderTitle?: string | null;
  body: string;
  createdAt: string;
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
  satExams: SatExam[];
  satAttempts: SatAttempt[];
  lessons: LessonItem[];
  challenges: ChallengeItem[];
  challengeSubmissions: ChallengeSubmission[];
  leaderboardExamScores: LeaderboardExamScore[];
  leaderboardChallengeScores: LeaderboardChallengeScore[];
  researchProjects: ResearchProjectItem[];
  publicTeam: PublicTeamMember[];
  staffMessages: StaffMessageItem[];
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
  createSatExam: (params: {
    title: string;
    subjectSlug: SubjectSlug;
    gradeCategory: string;
    durationMinutes: number;
    maxTabSwitches: number;
    linkedOlympiadId?: string | null;
    startsAt?: string | null;
    endsAt?: string | null;
    accessCode?: string | null;
    revealAnswers?: boolean;
    revealDelayMinutes?: number;
    shuffleQuestions?: boolean;
    requireApprovedMember?: boolean;
    requireWhitelist?: boolean;
    allowedUserIds?: string[];
    questions: SatQuestion[];
  }) => Promise<AuthResult>;
  toggleSatExamReveal: (id: string, reveal: boolean) => Promise<void>;
  updateSatExamWhitelist: (
    id: string,
    requireWhitelist: boolean,
    allowedUserIds: string[]
  ) => Promise<void>;
  deleteSatExam: (id: string) => Promise<void>;
  submitSatAttempt: (params: {
    examId: string;
    answers: Record<string, SatAnswerValue>;
    score: number;
    totalQuestions: number;
    timeSpentSeconds: number;
    tabSwitches: number;
    terminatedByAnticheat: boolean;
  }) => Promise<{ ok: boolean; error?: string; attempt?: SatAttempt }>;
  deleteSatAttempt: (id: string) => Promise<void>;
  createLesson: (params: {
    title: string;
    subjectSlug: SubjectSlug;
    gradeCategory: string;
    category: LessonItem["category"];
    videoUrl?: string | null;
    imageUrl?: string | null;
    description: string;
  }) => Promise<AuthResult>;
  deleteLesson: (id: string) => Promise<void>;
  uploadMediaImage: (
    file: File,
    folder: "lessons" | "exams" | "challenges" | "research"
  ) => Promise<{ ok: boolean; url?: string; error?: string }>;
  deleteMediaImage: (url: string) => Promise<void>;
  createChallenge: (params: {
    title: string;
    subjectSlug: SubjectSlug;
    gradeCategory: string;
    prompt: string;
    imageUrl?: string | null;
    acceptedAnswers: string[];
    points: number;
    hint?: string | null;
    explanation?: string | null;
    endsAt?: string | null;
  }) => Promise<AuthResult>;
  toggleChallengeActive: (id: string, isActive: boolean) => Promise<void>;
  deleteChallenge: (id: string) => Promise<void>;
  submitChallengeAnswer: (params: {
    challengeId: string;
    answer: string;
  }) => Promise<{ ok: boolean; isCorrect?: boolean; pointsAwarded?: number; error?: string }>;
  submitResearchProject: (params: {
    title: string;
    category: ResearchProjectItem["category"];
    subjectSlug: SubjectSlug;
    summary: string;
    linkUrl?: string | null;
    imageUrl?: string | null;
    authorName?: string;
    authorGrade?: string;
    publishDirectly?: boolean;
  }) => Promise<AuthResult>;
  reviewResearchProject: (
    id: string,
    status: "approved" | "rejected" | "pending",
    imageUrl?: string | null
  ) => Promise<void>;
  deleteResearchProject: (id: string) => Promise<void>;
  updateMemberRole: (params: {
    userId: string;
    role: UserRole;
    staffTitle?: string | null;
  }) => Promise<AuthResult>;
  sendStaffMessage: (body: string) => Promise<AuthResult>;
  deleteStaffMessage: (id: string) => Promise<void>;
  refreshStaffMessages: () => Promise<void>;
}

const STORAGE_KEYS = {
  user: "nova_v4_demo_user",
  regs: "nova_v4_demo_regs",
  apps: "nova_v4_demo_apps",
  announcements: "nova_v4_demo_announcements",
  certs: "nova_v5_demo_certs",
  olympiads: "nova_v6_demo_olympiads",
  calendar: "nova_v7_demo_calendar",
  satExams: "nova_v9_demo_sat_exams",
  satAttempts: "nova_v9_demo_sat_attempts",
  lessons: "nova_v10_demo_lessons",
  challenges: "nova_v11_demo_challenges",
  challengeSubmissions: "nova_v11_demo_challenge_subs",
  researchProjects: "nova_v12_demo_research",
  staffMessages: "nova_v14_demo_staff_messages",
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
  const [satExams, setSatExams] = useState<SatExam[]>([]);
  const [satAttempts, setSatAttempts] = useState<SatAttempt[]>([]);
  const [lessons, setLessons] = useState<LessonItem[]>([]);
  const [challenges, setChallenges] = useState<ChallengeItem[]>([]);
  const [challengeSubmissions, setChallengeSubmissions] = useState<ChallengeSubmission[]>([]);
  const [leaderboardExamScores, setLeaderboardExamScores] = useState<LeaderboardExamScore[]>([]);
  const [leaderboardChallengeScores, setLeaderboardChallengeScores] = useState<LeaderboardChallengeScore[]>([]);
  const [researchProjects, setResearchProjects] = useState<ResearchProjectItem[]>([]);
  const [publicTeam, setPublicTeam] = useState<PublicTeamMember[]>([]);
  const [staffMessages, setStaffMessages] = useState<StaffMessageItem[]>([]);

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
            { data: publicExams },
            { data: publicLessons },
            { data: publicChallenges },
            { data: lbExams },
            { data: lbChallenges },
            { data: publicResearch },
            { data: teamData },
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
            supabase
              .from("sat_exams")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase
              .from("lessons")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase
              .from("challenges")
              .select("*")
              .order("created_at", { ascending: false }),
            supabase.rpc("get_leaderboard_exam_scores"),
            supabase.rpc("get_leaderboard_challenge_scores"),
            supabase.from("research_projects").select("*").order("created_at", { ascending: false }),
            supabase.rpc("get_public_team"),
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

          if (active && publicLessons) {
            setLessons(
              publicLessons.map((l) => ({
                id: l.id,
                title: l.title,
                subjectSlug: (l.subject_slug as SubjectSlug) || "mathematics",
                gradeCategory: l.grade_category || "5–11-sinflar",
                category:
                  (l.category as LessonItem["category"]) || "Video dars",
                videoUrl: l.video_url || null,
                imageUrl: l.image_url || null,
                description: l.description || "",
                createdAt: new Date(l.created_at).toLocaleDateString(),
              }))
            );
          }

          if (active && publicExams) {
            setSatExams(
              publicExams.map((e) => ({
                id: e.id,
                title: e.title,
                subjectSlug: (e.subject_slug as SubjectSlug) || "mathematics",
                gradeCategory: e.grade_category || "5–11-sinflar",
                durationMinutes: Number(e.duration_minutes) || 45,
                maxTabSwitches: Number(e.max_tab_switches) || 1,
                linkedOlympiadId: e.linked_olympiad_id || null,
                startsAt: e.starts_at || null,
                endsAt: e.ends_at || null,
                accessCode: e.access_code || null,
                revealAnswers: Boolean(e.reveal_answers),
                revealDelayMinutes:
                  e.reveal_delay_minutes !== undefined && e.reveal_delay_minutes !== null
                    ? Number(e.reveal_delay_minutes)
                    : 60,
                shuffleQuestions: e.shuffle_questions !== false,
                requireApprovedMember: Boolean(e.require_approved_member),
                requireWhitelist: Boolean(e.require_whitelist),
                allowedUserIds: Array.isArray(e.allowed_user_ids)
                  ? (e.allowed_user_ids as string[])
                  : [],
                questions: Array.isArray(e.questions) ? (e.questions as SatQuestion[]) : [],
                isActive: e.is_active !== false,
                createdAt: new Date(e.created_at).toLocaleDateString(),
              }))
            );
          }

          if (active && publicChallenges) {
            setChallenges(
              publicChallenges.map((c: Record<string, unknown>) => ({
                id: String(c.id),
                title: String(c.title || ""),
                subjectSlug: (c.subject_slug as SubjectSlug) || "mathematics",
                gradeCategory: String(c.grade_category || "5–11-sinflar"),
                prompt: String(c.prompt || ""),
                imageUrl: (c.image_url as string) || null,
                acceptedAnswers: Array.isArray(c.accepted_answers)
                  ? (c.accepted_answers as string[])
                  : [],
                points: Number(c.points) || 10,
                hint: (c.hint as string) || null,
                explanation: (c.explanation as string) || null,
                isActive: c.is_active !== false,
                endsAt: (c.ends_at as string) || null,
                createdAt: new Date(String(c.created_at)).toLocaleDateString(),
              }))
            );
          }

          if (active && Array.isArray(lbExams)) {
            setLeaderboardExamScores(
              lbExams.map((r: Record<string, unknown>) => ({
                examId: String(r.exam_id),
                userId: String(r.user_id),
                studentName: String(r.student_name || "O'quvchi"),
                studentGrade: String(r.student_grade || ""),
                score: Number(r.score) || 0,
                weightedScore: Number(r.weighted_score ?? r.score) || 0,
                totalQuestions: Number(r.total_questions) || 0,
                timeSpentSeconds: Number(r.time_spent_seconds) || 0,
                submittedAt: String(r.submitted_at || ""),
              }))
            );
          }

          if (active && Array.isArray(lbChallenges)) {
            setLeaderboardChallengeScores(
              lbChallenges.map((r: Record<string, unknown>) => ({
                challengeId: String(r.challenge_id),
                userId: String(r.user_id),
                studentName: String(r.student_name || "O'quvchi"),
                studentGrade: String(r.student_grade || ""),
                isCorrect: Boolean(r.is_correct),
                pointsAwarded: Number(r.points_awarded) || 0,
                createdAt: String(r.created_at || ""),
              }))
            );
          }

          if (active && Array.isArray(publicResearch)) {
            setResearchProjects(
              publicResearch.map((r: Record<string, unknown>) => ({
                id: String(r.id),
                title: String(r.title || ""),
                category: (r.category as ResearchProjectItem["category"]) || "Ilmiy loyiha",
                subjectSlug: (r.subject_slug as SubjectSlug) || "mathematics",
                authorId: (r.author_id as string) || null,
                authorName: String(r.author_name || "NOVA O'quvchisi"),
                authorGrade: String(r.author_grade || ""),
                summary: String(r.summary || ""),
                linkUrl: (r.link_url as string) || null,
                imageUrl: (r.image_url as string) || null,
                status: (r.status as ResearchProjectItem["status"]) || "approved",
                createdAt: new Date(String(r.created_at)).toLocaleDateString(),
              }))
            );
          }

          if (active && Array.isArray(teamData)) {
            setPublicTeam(
              teamData.map((t: Record<string, unknown>) => ({
                id: String(t.id),
                fullName: String(t.full_name || "NOVA Jamoasi"),
                grade: String(t.grade || ""),
                primarySubject: (t.primary_subject as SubjectSlug) || "mathematics",
                role: (t.role as UserRole) || "student",
                staffTitle: (t.staff_title as string) || null,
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
              staffTitle: (profile?.staff_title as string) || null,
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

            const attemptsQuery =
              role === "admin" || role === "exam_manager" || role === "coordinator"
                ? supabase
                    .from("sat_attempts")
                    .select("*")
                    .order("submitted_at", { ascending: false })
                : supabase
                    .from("sat_attempts")
                    .select("*")
                    .eq("user_id", authUser.id)
                    .order("submitted_at", { ascending: false });

            const challengeSubsQuery =
              role === "admin"
                ? supabase
                    .from("challenge_submissions")
                    .select("*")
                    .order("created_at", { ascending: false })
                : supabase
                    .from("challenge_submissions")
                    .select("*")
                    .eq("user_id", authUser.id)
                    .order("created_at", { ascending: false });

            const [
              { data: regs },
              { data: apps },
              { data: anns },
              { data: certs },
              { data: allProfiles },
              { data: attemptsData },
              { data: challengeSubsData },
              { data: staffMsgsData },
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
              isStaffRole(role)
                ? supabase
                    .from("profiles")
                    .select("id, full_name, email, grade, primary_subject, role, staff_title")
                    .order("created_at", { ascending: false })
                : Promise.resolve({ data: null }),
              attemptsQuery,
              challengeSubsQuery,
              isStaffRole(role)
                ? supabase
                    .from("staff_messages")
                    .select("*")
                    .order("created_at", { ascending: true })
                    .limit(100)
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
                  primarySubject: (p.primary_subject as SubjectSlug) || "mathematics",
                  role: (p.role as UserRole) || "student",
                  staffTitle: (p.staff_title as string) || null,
                }))
              );
            }
            if (active && attemptsData) {
              setSatAttempts(
                attemptsData.map((a) => ({
                  id: a.id,
                  examId: a.exam_id,
                  userId: a.user_id,
                  studentName: a.student_name,
                  studentGrade: a.student_grade || "10",
                  answers: (a.answers as Record<string, SatAnswerValue>) || {},
                  score: Number(a.score) || 0,
                  totalQuestions: Number(a.total_questions) || 0,
                  timeSpentSeconds: Number(a.time_spent_seconds) || 0,
                  tabSwitches: Number(a.tab_switches) || 0,
                  terminatedByAnticheat: Boolean(a.terminated_by_anticheat),
                  submittedAt: new Date(a.submitted_at).toLocaleString(),
                }))
              );
            }

            if (active && challengeSubsData) {
              setChallengeSubmissions(
                challengeSubsData.map((s: Record<string, unknown>) => ({
                  id: String(s.id),
                  challengeId: String(s.challenge_id),
                  userId: String(s.user_id),
                  studentName: String(s.student_name || "O'quvchi"),
                  studentGrade: String(s.student_grade || ""),
                  answer: String(s.answer || ""),
                  isCorrect: Boolean(s.is_correct),
                  pointsAwarded: Number(s.points_awarded) || 0,
                  createdAt: new Date(String(s.created_at)).toLocaleString(),
                }))
              );
            }

            if (active && Array.isArray(staffMsgsData)) {
              setStaffMessages(
                staffMsgsData.map((m: Record<string, unknown>) => ({
                  id: String(m.id),
                  senderId: String(m.sender_id),
                  senderName: String(m.sender_name || "Admin"),
                  senderRole: (m.sender_role as UserRole) || "admin",
                  senderTitle: (m.sender_title as string) || null,
                  body: String(m.body || ""),
                  createdAt: new Date(String(m.created_at)).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  }),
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
        const storedSatExams = safeReadJSON<SatExam[]>(
          STORAGE_KEYS.satExams,
          []
        );
        const storedSatAttempts = safeReadJSON<SatAttempt[]>(
          STORAGE_KEYS.satAttempts,
          []
        );
        setUser(storedUser);
        setRegistrations(storedRegs);
        setApplications(storedApps);
        setAnnouncements(storedAnns);
        setCertificates(storedCerts);
        setOlympiads(storedOlympiads);
        setCalendarItems(storedCalendar);
        setSatExams(storedSatExams);
        setSatAttempts(storedSatAttempts);
        const storedLessons = safeReadJSON<LessonItem[]>(STORAGE_KEYS.lessons, []);
        const storedChallenges = safeReadJSON<ChallengeItem[]>(STORAGE_KEYS.challenges, []);
        const storedChallengeSubs = safeReadJSON<ChallengeSubmission[]>(STORAGE_KEYS.challengeSubmissions, []);
        setResearchProjects(safeReadJSON<ResearchProjectItem[]>(STORAGE_KEYS.researchProjects, []));
        setStaffMessages(safeReadJSON<StaffMessageItem[]>(STORAGE_KEYS.staffMessages, []));
        setChallenges(storedChallenges);
        setChallengeSubmissions(storedChallengeSubs);
        setLeaderboardChallengeScores(
          storedChallengeSubs.map((s) => ({
            challengeId: s.challengeId,
            userId: s.userId,
            studentName: s.studentName,
            studentGrade: s.studentGrade,
            isCorrect: s.isCorrect,
            pointsAwarded: s.pointsAwarded,
            createdAt: s.createdAt,
          }))
        );
        setLessons(storedLessons);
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

  const createSatExam = useCallback(
    async (params: {
      title: string;
      subjectSlug: SubjectSlug;
      gradeCategory: string;
      durationMinutes: number;
      maxTabSwitches: number;
      linkedOlympiadId?: string | null;
      startsAt?: string | null;
      endsAt?: string | null;
      accessCode?: string | null;
      revealAnswers?: boolean;
      revealDelayMinutes?: number;
      shuffleQuestions?: boolean;
      requireApprovedMember?: boolean;
      requireWhitelist?: boolean;
      allowedUserIds?: string[];
      questions: SatQuestion[];
    }): Promise<AuthResult> => {
      if (!params.title.trim() || params.questions.length === 0) {
        return { ok: false, error: "Test nomi va kamida 1 ta savol kiriting." };
      }
      const revealDelay =
        typeof params.revealDelayMinutes === "number" && params.revealDelayMinutes >= 0
          ? params.revealDelayMinutes
          : 60;
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("sat_exams")
          .insert({
            title: params.title.trim(),
            subject_slug: params.subjectSlug,
            grade_category: params.gradeCategory.trim() || "5–11-sinflar",
            duration_minutes: Math.max(5, params.durationMinutes || 45),
            max_tab_switches: Math.max(1, params.maxTabSwitches || 1),
            linked_olympiad_id: params.linkedOlympiadId?.trim() || null,
            starts_at: params.startsAt || null,
            ends_at: params.endsAt || null,
            access_code: params.accessCode?.trim() || null,
            reveal_answers: Boolean(params.revealAnswers),
            reveal_delay_minutes: revealDelay,
            shuffle_questions: params.shuffleQuestions !== false,
            require_approved_member: Boolean(params.requireApprovedMember),
            require_whitelist: Boolean(params.requireWhitelist),
            allowed_user_ids: params.allowedUserIds || [],
            questions: params.questions,
            is_active: true,
            created_by: user?.id || null,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }

        const nextExam: SatExam = {
          id: data.id,
          title: data.title,
          subjectSlug: (data.subject_slug as SubjectSlug) || "mathematics",
          gradeCategory: data.grade_category || "5–11-sinflar",
          durationMinutes: Number(data.duration_minutes) || 45,
          maxTabSwitches: Number(data.max_tab_switches) || 1,
          linkedOlympiadId: data.linked_olympiad_id || null,
          startsAt: data.starts_at || null,
          endsAt: data.ends_at || null,
          accessCode: data.access_code || null,
          revealAnswers: Boolean(data.reveal_answers),
          revealDelayMinutes:
            data.reveal_delay_minutes !== undefined && data.reveal_delay_minutes !== null
              ? Number(data.reveal_delay_minutes)
              : 60,
          shuffleQuestions: data.shuffle_questions !== false,
          requireApprovedMember: Boolean(data.require_approved_member),
          requireWhitelist: Boolean(data.require_whitelist),
          allowedUserIds: Array.isArray(data.allowed_user_ids)
            ? (data.allowed_user_ids as string[])
            : [],
          questions: Array.isArray(data.questions) ? (data.questions as SatQuestion[]) : [],
          isActive: data.is_active !== false,
          createdAt: new Date(data.created_at).toLocaleDateString(),
        };
        setSatExams((prev) => [nextExam, ...prev]);
        return { ok: true };
      }

      const nextExam: SatExam = {
        id: `sat-${Date.now()}`,
        title: params.title.trim(),
        subjectSlug: params.subjectSlug,
        gradeCategory: params.gradeCategory.trim() || "5–11-sinflar",
        durationMinutes: Math.max(5, params.durationMinutes || 45),
        maxTabSwitches: Math.max(1, params.maxTabSwitches || 1),
        linkedOlympiadId: params.linkedOlympiadId?.trim() || null,
        startsAt: params.startsAt || null,
        endsAt: params.endsAt || null,
        accessCode: params.accessCode?.trim() || null,
        revealAnswers: Boolean(params.revealAnswers),
        revealDelayMinutes: revealDelay,
        shuffleQuestions: params.shuffleQuestions !== false,
        requireApprovedMember: Boolean(params.requireApprovedMember),
        requireWhitelist: Boolean(params.requireWhitelist),
        allowedUserIds: params.allowedUserIds || [],
        questions: params.questions,
        isActive: true,
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [nextExam, ...satExams];
      setSatExams(nextList);
      safeWriteJSON(STORAGE_KEYS.satExams, nextList);
      return { ok: true };
    },
    [satExams, user?.id]
  );

  const toggleSatExamReveal = useCallback(
    async (id: string, reveal: boolean) => {
      const nextList = satExams.map((e) =>
        e.id === id ? { ...e, revealAnswers: reveal } : e
      );
      setSatExams(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from("sat_exams")
          .update({ reveal_answers: reveal })
          .eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.satExams, nextList);
      }
    },
    [satExams]
  );

  const updateSatExamWhitelist = useCallback(
    async (
      id: string,
      requireWhitelist: boolean,
      allowedUserIds: string[]
    ) => {
      const uniqueIds = Array.from(new Set(allowedUserIds));
      const nextList = satExams.map((e) =>
        e.id === id
          ? { ...e, requireWhitelist, allowedUserIds: uniqueIds }
          : e
      );
      setSatExams(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from("sat_exams")
          .update({
            require_whitelist: requireWhitelist,
            allowed_user_ids: uniqueIds,
          })
          .eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.satExams, nextList);
      }
    },
    [satExams]
  );

  const deleteSatExam = useCallback(
    async (id: string) => {
      const nextList = satExams.filter((e) => e.id !== id);
      setSatExams(nextList);
      setSatAttempts((prev) => prev.filter((a) => a.examId !== id));
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("sat_exams").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.satExams, nextList);
      }
    },
    [satExams]
  );

  const submitSatAttempt = useCallback(
    async (params: {
      examId: string;
      answers: Record<string, SatAnswerValue>;
      score: number;
      totalQuestions: number;
      timeSpentSeconds: number;
      tabSwitches: number;
      terminatedByAnticheat: boolean;
    }): Promise<{ ok: boolean; error?: string; attempt?: SatAttempt }> => {
      if (!user) {
        return { ok: false, error: "Natijani saqlash uchun tizimga kiring." };
      }
      const supabase = getSupabaseClient();
      if (supabase) {
        const targetExam = satExams.find((e) => e.id === params.examId);
        const computedWeighted = targetExam
          ? evaluateExamAnswers(targetExam, params.answers).earnedPoints
          : params.score;

        const basePayload = {
          exam_id: params.examId,
          user_id: user.id,
          student_name: user.fullName,
          student_grade: user.grade,
          answers: params.answers,
          score: params.score,
          total_questions: params.totalQuestions,
          time_spent_seconds: params.timeSpentSeconds,
          tab_switches: params.tabSwitches,
          terminated_by_anticheat: params.terminatedByAnticheat,
        };

        let { data, error } = await supabase
          .from("sat_attempts")
          .insert({ ...basePayload, weighted_score: computedWeighted })
          .select("*")
          .single();

        if (error && error.message?.toLowerCase().includes("weighted_score")) {
          const retry = await supabase
            .from("sat_attempts")
            .insert(basePayload)
            .select("*")
            .single();
          data = retry.data;
          error = retry.error;
        }

        if (error) {
          return { ok: false, error: error.message };
        }

        const attempt: SatAttempt = {
          id: data.id,
          examId: data.exam_id,
          userId: data.user_id,
          studentName: data.student_name,
          studentGrade: data.student_grade || user.grade,
          answers: (data.answers as Record<string, SatAnswerValue>) || {},
          score: Number(data.score) || 0,
          totalQuestions: Number(data.total_questions) || 0,
          timeSpentSeconds: Number(data.time_spent_seconds) || 0,
          tabSwitches: Number(data.tab_switches) || 0,
          terminatedByAnticheat: Boolean(data.terminated_by_anticheat),
          submittedAt: new Date(data.submitted_at).toLocaleString(),
        };
        setSatAttempts((prev) => [attempt, ...prev.filter((a) => !(a.examId === attempt.examId && a.userId === attempt.userId))]);
        return { ok: true, attempt };
      }

      const attempt: SatAttempt = {
        id: `att-${Date.now()}`,
        examId: params.examId,
        userId: user.id,
        studentName: user.fullName,
        studentGrade: user.grade,
        answers: params.answers,
        score: params.score,
        totalQuestions: params.totalQuestions,
        timeSpentSeconds: params.timeSpentSeconds,
        tabSwitches: params.tabSwitches,
        terminatedByAnticheat: params.terminatedByAnticheat,
        submittedAt: new Date().toLocaleString(),
      };
      const nextList = [attempt, ...satAttempts.filter((a) => !(a.examId === attempt.examId && a.userId === attempt.userId))];
      setSatAttempts(nextList);
      safeWriteJSON(STORAGE_KEYS.satAttempts, nextList);
      return { ok: true, attempt };
    },
    [satAttempts, satExams, user]
  );

  const deleteSatAttempt = useCallback(
    async (id: string) => {
      const nextList = satAttempts.filter((a) => a.id !== id);
      setSatAttempts(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("sat_attempts").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.satAttempts, nextList);
      }
    },
    [satAttempts]
  );

  const uploadMediaImage = useCallback(
    async (
      file: File,
      folder: "lessons" | "exams" | "challenges" | "research"
    ): Promise<{ ok: boolean; url?: string; error?: string }> => {
      if (!file.type.startsWith("image/")) {
        return { ok: false, error: "Faqat rasm fayllari (PNG, JPG, WebP) ruxsat etiladi." };
      }
      if (file.size > 5 * 1024 * 1024) {
        return { ok: false, error: "Rasm hajmi 5 MB dan oshmasligi kerak." };
      }
      const supabase = getSupabaseClient();
      if (supabase) {
        const ext = file.name.split(".").pop()?.toLowerCase() || "png";
        const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from("media")
          .upload(path, file, { cacheControl: "3600", upsert: false });
        if (upErr) {
          return { ok: false, error: upErr.message };
        }
        const { data: urlData } = supabase.storage
          .from("media")
          .getPublicUrl(path);
        return { ok: true, url: urlData.publicUrl };
      }
      return await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve({ ok: true, url: String(reader.result || "") });
        reader.onerror = () =>
          resolve({ ok: false, error: "Rasmni o'qishda xatolik." });
        reader.readAsDataURL(file);
      });
    },
    []
  );

  const deleteMediaImage = useCallback(async (url: string) => {
    const supabase = getSupabaseClient();
    if (!supabase || !url) return;
    const marker = "/storage/v1/object/public/media/";
    const idx = url.indexOf(marker);
    if (idx === -1) return;
    const path = decodeURIComponent(url.slice(idx + marker.length));
    if (path) {
      await supabase.storage.from("media").remove([path]);
    }
  }, []);

  const createLesson = useCallback(
    async (params: {
      title: string;
      subjectSlug: SubjectSlug;
      gradeCategory: string;
      category: LessonItem["category"];
      videoUrl?: string | null;
      imageUrl?: string | null;
      description: string;
    }): Promise<AuthResult> => {
      if (!params.title.trim()) {
        return { ok: false, error: "Dars sarlavhasini kiriting." };
      }
      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("lessons")
          .insert({
            title: params.title.trim(),
            subject_slug: params.subjectSlug,
            grade_category: params.gradeCategory.trim() || "5–11-sinflar",
            category: params.category,
            video_url: params.videoUrl?.trim() || null,
            image_url: params.imageUrl?.trim() || null,
            description: params.description.trim(),
            created_by: user?.id || null,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }
        const nextItem: LessonItem = {
          id: data.id,
          title: data.title,
          subjectSlug: (data.subject_slug as SubjectSlug) || "mathematics",
          gradeCategory: data.grade_category || "5–11-sinflar",
          category: (data.category as LessonItem["category"]) || "Video dars",
          videoUrl: data.video_url || null,
          imageUrl: data.image_url || null,
          description: data.description || "",
          createdAt: new Date(data.created_at).toLocaleDateString(),
        };
        setLessons((prev) => [nextItem, ...prev]);
        return { ok: true };
      }

      const nextItem: LessonItem = {
        id: `lesson-${Date.now()}`,
        title: params.title.trim(),
        subjectSlug: params.subjectSlug,
        gradeCategory: params.gradeCategory.trim() || "5–11-sinflar",
        category: params.category,
        videoUrl: params.videoUrl?.trim() || null,
        imageUrl: params.imageUrl?.trim() || null,
        description: params.description.trim(),
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [nextItem, ...lessons];
      setLessons(nextList);
      safeWriteJSON(STORAGE_KEYS.lessons, nextList);
      return { ok: true };
    },
    [lessons, user?.id]
  );

  const deleteLesson = useCallback(
    async (id: string) => {
      const target = lessons.find((l) => l.id === id);
      const nextList = lessons.filter((l) => l.id !== id);
      setLessons(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("lessons").delete().eq("id", id);
        if (target?.imageUrl) {
          await deleteMediaImage(target.imageUrl);
        }
      } else {
        safeWriteJSON(STORAGE_KEYS.lessons, nextList);
      }
    },
    [lessons, deleteMediaImage]
  );

  const createChallenge = useCallback(
    async (params: {
      title: string;
      subjectSlug: SubjectSlug;
      gradeCategory: string;
      prompt: string;
      imageUrl?: string | null;
      acceptedAnswers: string[];
      points: number;
      hint?: string | null;
      explanation?: string | null;
      endsAt?: string | null;
    }): Promise<AuthResult> => {
      if (!params.title.trim() || !params.prompt.trim()) {
        return { ok: false, error: "Sarlavha va masala matnini kiriting." };
      }
      const cleanAnswers = params.acceptedAnswers
        .map((a) => a.trim())
        .filter(Boolean);
      if (cleanAnswers.length === 0) {
        return { ok: false, error: "Kamida bitta to'g'ri javob kiriting." };
      }

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("challenges")
          .insert({
            title: params.title.trim(),
            subject_slug: params.subjectSlug,
            grade_category: params.gradeCategory.trim() || "5–11-sinflar",
            prompt: params.prompt.trim(),
            image_url: params.imageUrl?.trim() || null,
            accepted_answers: cleanAnswers,
            points: Math.max(1, Math.round(params.points || 10)),
            hint: params.hint?.trim() || null,
            explanation: params.explanation?.trim() || null,
            ends_at: params.endsAt || null,
            is_active: true,
            created_by: user?.id || null,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }
        const item: ChallengeItem = {
          id: data.id,
          title: data.title,
          subjectSlug: (data.subject_slug as SubjectSlug) || params.subjectSlug,
          gradeCategory: data.grade_category || "5–11-sinflar",
          prompt: data.prompt,
          imageUrl: data.image_url || null,
          acceptedAnswers: Array.isArray(data.accepted_answers)
            ? (data.accepted_answers as string[])
            : cleanAnswers,
          points: Number(data.points) || 10,
          hint: data.hint || null,
          explanation: data.explanation || null,
          isActive: data.is_active !== false,
          endsAt: data.ends_at || null,
          createdAt: new Date(data.created_at).toLocaleDateString(),
        };
        setChallenges((prev) => [item, ...prev]);
        return { ok: true };
      }

      const item: ChallengeItem = {
        id: `ch-${Date.now()}`,
        title: params.title.trim(),
        subjectSlug: params.subjectSlug,
        gradeCategory: params.gradeCategory.trim() || "5–11-sinflar",
        prompt: params.prompt.trim(),
        imageUrl: params.imageUrl?.trim() || null,
        acceptedAnswers: cleanAnswers,
        points: Math.max(1, Math.round(params.points || 10)),
        hint: params.hint?.trim() || null,
        explanation: params.explanation?.trim() || null,
        isActive: true,
        endsAt: params.endsAt || null,
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [item, ...challenges];
      setChallenges(nextList);
      safeWriteJSON(STORAGE_KEYS.challenges, nextList);
      return { ok: true };
    },
    [challenges, user?.id]
  );

  const toggleChallengeActive = useCallback(
    async (id: string, isActive: boolean) => {
      const nextList = challenges.map((c) =>
        c.id === id ? { ...c, isActive } : c
      );
      setChallenges(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase
          .from("challenges")
          .update({ is_active: isActive })
          .eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.challenges, nextList);
      }
    },
    [challenges]
  );

  const deleteChallenge = useCallback(
    async (id: string) => {
      const target = challenges.find((c) => c.id === id);
      const nextList = challenges.filter((c) => c.id !== id);
      setChallenges(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("challenges").delete().eq("id", id);
        if (target?.imageUrl) {
          await deleteMediaImage(target.imageUrl);
        }
      } else {
        safeWriteJSON(STORAGE_KEYS.challenges, nextList);
      }
    },
    [challenges, deleteMediaImage]
  );

  const submitChallengeAnswer = useCallback(
    async (params: {
      challengeId: string;
      answer: string;
    }): Promise<{
      ok: boolean;
      isCorrect?: boolean;
      pointsAwarded?: number;
      error?: string;
    }> => {
      if (!user) {
        return { ok: false, error: "Javob yuborish uchun tizimga kiring." };
      }
      const target = challenges.find((c) => c.id === params.challengeId);
      if (!target) {
        return { ok: false, error: "Masala topilmadi." };
      }
      if (!params.answer.trim()) {
        return { ok: false, error: "Javobingizni kiriting." };
      }
      const already = challengeSubmissions.find(
        (s) => s.challengeId === params.challengeId && s.userId === user.id
      );
      if (already) {
        return { ok: false, error: "Siz bu masalaga allaqachon javob yuborgansiz." };
      }

      const isCorrect = isChallengeAnswerCorrect(
        params.answer,
        target.acceptedAnswers
      );
      const pointsAwarded = isCorrect ? target.points : 0;

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("challenge_submissions")
          .insert({
            challenge_id: params.challengeId,
            user_id: user.id,
            student_name: user.fullName,
            student_grade: user.grade,
            answer: params.answer.trim(),
            is_correct: isCorrect,
            points_awarded: pointsAwarded,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }
        const sub: ChallengeSubmission = {
          id: data.id,
          challengeId: data.challenge_id,
          userId: data.user_id,
          studentName: data.student_name,
          studentGrade: data.student_grade || user.grade,
          answer: data.answer,
          isCorrect: Boolean(data.is_correct),
          pointsAwarded: Number(data.points_awarded) || 0,
          createdAt: new Date(data.created_at).toLocaleString(),
        };
        setChallengeSubmissions((prev) => [sub, ...prev]);
        setLeaderboardChallengeScores((prev) => [
          {
            challengeId: sub.challengeId,
            userId: sub.userId,
            studentName: sub.studentName,
            studentGrade: sub.studentGrade,
            isCorrect: sub.isCorrect,
            pointsAwarded: sub.pointsAwarded,
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ]);
        return { ok: true, isCorrect, pointsAwarded };
      }

      const sub: ChallengeSubmission = {
        id: `chsub-${Date.now()}`,
        challengeId: params.challengeId,
        userId: user.id,
        studentName: user.fullName,
        studentGrade: user.grade,
        answer: params.answer.trim(),
        isCorrect,
        pointsAwarded,
        createdAt: new Date().toLocaleString(),
      };
      const nextSubs = [sub, ...challengeSubmissions];
      setChallengeSubmissions(nextSubs);
      safeWriteJSON(STORAGE_KEYS.challengeSubmissions, nextSubs);
      setLeaderboardChallengeScores((prev) => [
        {
          challengeId: sub.challengeId,
          userId: sub.userId,
          studentName: sub.studentName,
          studentGrade: sub.studentGrade,
          isCorrect: sub.isCorrect,
          pointsAwarded: sub.pointsAwarded,
          createdAt: new Date().toISOString(),
        },
        ...prev,
      ]);
      return { ok: true, isCorrect, pointsAwarded };
    },
    [challenges, challengeSubmissions, user]
  );

  const submitResearchProject = useCallback(
    async (params: {
      title: string;
      category: ResearchProjectItem["category"];
      subjectSlug: SubjectSlug;
      summary: string;
      linkUrl?: string | null;
      imageUrl?: string | null;
      authorName?: string;
      authorGrade?: string;
      publishDirectly?: boolean;
    }): Promise<AuthResult> => {
      if (!user) {
        return { ok: false, error: "Loyiha yuborish uchun tizimga kiring." };
      }
      if (!params.title.trim() || !params.summary.trim()) {
        return { ok: false, error: "Loyiha nomi va tavsifini kiriting." };
      }
      const isAdminPublish = user.role === "admin" && Boolean(params.publishDirectly);
      const status: ResearchProjectItem["status"] = isAdminPublish ? "approved" : "pending";
      const safeImageUrl = isAdminPublish ? params.imageUrl?.trim() || null : null;
      const authorName = (params.authorName || user.fullName).trim();
      const authorGrade = (params.authorGrade || user.grade).trim();

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("research_projects")
          .insert({
            title: params.title.trim(),
            category: params.category,
            subject_slug: params.subjectSlug,
            author_id: user.id,
            author_name: authorName,
            author_grade: authorGrade,
            summary: params.summary.trim(),
            link_url: params.linkUrl?.trim() || null,
            image_url: safeImageUrl,
            status,
          })
          .select("*")
          .single();

        if (error) {
          return { ok: false, error: error.message };
        }
        const item: ResearchProjectItem = {
          id: data.id,
          title: data.title,
          category: (data.category as ResearchProjectItem["category"]) || params.category,
          subjectSlug: (data.subject_slug as SubjectSlug) || params.subjectSlug,
          authorId: data.author_id || user.id,
          authorName: data.author_name || authorName,
          authorGrade: data.author_grade || authorGrade,
          summary: data.summary,
          linkUrl: data.link_url || null,
          imageUrl: data.image_url || null,
          status: (data.status as ResearchProjectItem["status"]) || status,
          createdAt: new Date(data.created_at).toLocaleDateString(),
        };
        setResearchProjects((prev) => [item, ...prev]);
        return { ok: true };
      }

      const item: ResearchProjectItem = {
        id: `res-${Date.now()}`,
        title: params.title.trim(),
        category: params.category,
        subjectSlug: params.subjectSlug,
        authorId: user.id,
        authorName,
        authorGrade,
        summary: params.summary.trim(),
        linkUrl: params.linkUrl?.trim() || null,
        imageUrl: safeImageUrl,
        status,
        createdAt: new Date().toLocaleDateString(),
      };
      const nextList = [item, ...researchProjects];
      setResearchProjects(nextList);
      safeWriteJSON(STORAGE_KEYS.researchProjects, nextList);
      return { ok: true };
    },
    [researchProjects, user]
  );

  const reviewResearchProject = useCallback(
    async (
      id: string,
      status: "approved" | "rejected" | "pending",
      imageUrl?: string | null
    ) => {
      const nextList = researchProjects.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              imageUrl: imageUrl !== undefined ? imageUrl : r.imageUrl,
            }
          : r
      );
      setResearchProjects(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        const patch: Record<string, unknown> = { status };
        if (imageUrl !== undefined) {
          patch.image_url = imageUrl;
        }
        await supabase.from("research_projects").update(patch).eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.researchProjects, nextList);
      }
    },
    [researchProjects]
  );

  const deleteResearchProject = useCallback(
    async (id: string) => {
      const target = researchProjects.find((r) => r.id === id);
      const nextList = researchProjects.filter((r) => r.id !== id);
      setResearchProjects(nextList);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("research_projects").delete().eq("id", id);
        if (target?.imageUrl) {
          await deleteMediaImage(target.imageUrl);
        }
      } else {
        safeWriteJSON(STORAGE_KEYS.researchProjects, nextList);
      }
    },
    [researchProjects, deleteMediaImage]
  );

  const updateMemberRole = useCallback(
    async (params: {
      userId: string;
      role: UserRole;
      staffTitle?: string | null;
    }): Promise<AuthResult> => {
      if (user?.role !== "admin") {
        return { ok: false, error: "Faqat Bosh Admin rollarni o'zgartira oladi." };
      }
      const cleanTitle = params.staffTitle?.trim() || null;
      const supabase = getSupabaseClient();
      if (supabase) {
        const { error } = await supabase
          .from("profiles")
          .update({
            role: params.role,
            staff_title: params.role === "student" ? null : cleanTitle,
          })
          .eq("id", params.userId);
        if (error) {
          return { ok: false, error: error.message };
        }
        setProfiles((prev) =>
          prev.map((p) =>
            p.id === params.userId
              ? {
                  ...p,
                  role: params.role,
                  staffTitle: params.role === "student" ? null : cleanTitle,
                }
              : p
          )
        );
        const { data: teamData } = await supabase.rpc("get_public_team");
        if (Array.isArray(teamData)) {
          setPublicTeam(
            teamData.map((t: Record<string, unknown>) => ({
              id: String(t.id),
              fullName: String(t.full_name || "NOVA Jamoasi"),
              grade: String(t.grade || ""),
              primarySubject: (t.primary_subject as SubjectSlug) || "mathematics",
              role: (t.role as UserRole) || "student",
              staffTitle: (t.staff_title as string) || null,
            }))
          );
        }
        return { ok: true };
      }

      setProfiles((prev) =>
        prev.map((p) =>
          p.id === params.userId
            ? {
                ...p,
                role: params.role,
                staffTitle: params.role === "student" ? null : cleanTitle,
              }
            : p
        )
      );
      return { ok: true };
    },
    [user?.role]
  );

  const refreshStaffMessages = useCallback(async () => {
    if (!isStaffRole(user?.role)) return;
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const { data } = await supabase
      .from("staff_messages")
      .select("*")
      .order("created_at", { ascending: true })
      .limit(100);
    if (Array.isArray(data)) {
      setStaffMessages(
        data.map((m: Record<string, unknown>) => ({
          id: String(m.id),
          senderId: String(m.sender_id),
          senderName: String(m.sender_name || "Admin"),
          senderRole: (m.sender_role as UserRole) || "admin",
          senderTitle: (m.sender_title as string) || null,
          body: String(m.body || ""),
          createdAt: new Date(String(m.created_at)).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        }))
      );
    }
  }, [user?.role]);

  const sendStaffMessage = useCallback(
    async (body: string): Promise<AuthResult> => {
      if (!user || !isStaffRole(user.role)) {
        return { ok: false, error: "Faqat NOVA jamoasi xabar yoza oladi." };
      }
      const clean = body.trim();
      if (!clean) return { ok: false, error: "Xabar matnini kiriting." };

      const supabase = getSupabaseClient();
      if (supabase) {
        const { data, error } = await supabase
          .from("staff_messages")
          .insert({
            sender_id: user.id,
            sender_name: user.fullName,
            sender_role: user.role,
            sender_title: user.staffTitle || null,
            body: clean,
          })
          .select("*")
          .single();
        if (error) {
          return { ok: false, error: error.message };
        }
        const msg: StaffMessageItem = {
          id: data.id,
          senderId: data.sender_id,
          senderName: data.sender_name,
          senderRole: (data.sender_role as UserRole) || user.role,
          senderTitle: data.sender_title || null,
          body: data.body,
          createdAt: new Date(data.created_at).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setStaffMessages((prev) => [...prev, msg]);
        return { ok: true };
      }

      const msg: StaffMessageItem = {
        id: `smsg-${Date.now()}`,
        senderId: user.id,
        senderName: user.fullName,
        senderRole: user.role,
        senderTitle: user.staffTitle || null,
        body: clean,
        createdAt: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      const next = [...staffMessages, msg];
      setStaffMessages(next);
      safeWriteJSON(STORAGE_KEYS.staffMessages, next);
      return { ok: true };
    },
    [staffMessages, user]
  );

  const deleteStaffMessage = useCallback(
    async (id: string) => {
      const next = staffMessages.filter((m) => m.id !== id);
      setStaffMessages(next);
      const supabase = getSupabaseClient();
      if (supabase) {
        await supabase.from("staff_messages").delete().eq("id", id);
      } else {
        safeWriteJSON(STORAGE_KEYS.staffMessages, next);
      }
    },
    [staffMessages]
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
        satExams,
        satAttempts,
        lessons,
        challenges,
        challengeSubmissions,
        leaderboardExamScores,
        leaderboardChallengeScores,
        researchProjects,
        publicTeam,
        staffMessages,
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
        createSatExam,
        toggleSatExamReveal,
        updateSatExamWhitelist,
        deleteSatExam,
        submitSatAttempt,
        deleteSatAttempt,
        createLesson,
        deleteLesson,
        uploadMediaImage,
        deleteMediaImage,
        createChallenge,
        toggleChallengeActive,
        deleteChallenge,
        submitChallengeAnswer,
        submitResearchProject,
        reviewResearchProject,
        deleteResearchProject,
        updateMemberRole,
        sendStaffMessage,
        deleteStaffMessage,
        refreshStaffMessages,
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
