export type SubjectSlug = "mathematics" | "physics" | "english" | "programming";

export type GradeCategory = "5–6" | "7–8" | "9–11";

export type UserRole = "student" | "teacher" | "mentor" | "admin";

export type AccountStatus = "active" | "email_unverified" | "suspended";

export type MembershipStatus =
  | "not_applied"
  | "pending"
  | "approved"
  | "rejected";

export type OlympiadStatus =
  | "Registration Open"
  | "Scheduled"
  | "In Preparation";

export interface OlympiadItem {
  id: string;
  title: string;
  subjectSlug: SubjectSlug;
  subjectName: string;
  gradeCategory: GradeCategory;
  startDate: string;
  registrationDeadline: string;
  status: OlympiadStatus;
  format: string;
  duration: string;
  description: string;
  topics: string[];
  stages: string[];
  rules: string[];
  isSample: true;
}

export interface SubjectTrack {
  grade: GradeCategory;
  title: string;
  focus: string;
  topics: string[];
}

export interface SubjectDetail {
  slug: SubjectSlug;
  name: string;
  shortTitle: string;
  tagline: string;
  shortDescription: string;
  overview: string;
  accentGradient: string;
  badgeText: string;
  tracks: SubjectTrack[];
  methodology: {
    title: string;
    description: string;
  }[];
  resources: {
    title: string;
    type: string;
    level: GradeCategory | "All Grades";
    note: string;
  }[];
}

export type ResearchCategory =
  | "Scientific Project"
  | "Research Paper"
  | "Tech & AI Innovation"
  | "Presentation";

export interface ResearchItem {
  id: string;
  title: string;
  category: ResearchCategory;
  field: string;
  authors: string[];
  mentor: string;
  summary: string;
  methodology: string;
  outcome: string;
  presentationFormat: string;
  stack?: string[];
  isSample: true;
}

export type EventCategory =
  | "NOVA Event"
  | "Inter-School Collaboration"
  | "International Competition";

export interface EventItem {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  monthTag: string;
  location: string;
  summary: string;
  eligibility: string;
  isSample: true;
}

export interface LeadershipPosition {
  id: string;
  roleTitle: string;
  division: string;
  mandate: string;
  responsibilities: string[];
  holderName: string | null;
  statusLabel: string;
  isEditablePlaceholder: true;
}

export interface AcademicProgram {
  id: string;
  title: string;
  category: string;
  audience: GradeCategory | "All Grades";
  scheduleFormat: string;
  summary: string;
  outcomes: string[];
  isSample: true;
}
