export type SubjectSlug = "mathematics" | "physics" | "english" | "programming";

export type GradeCategory = "5–6" | "7–8" | "9–11";

export type OlympiadStatus =
  | "Ro‘yxat ochiq"
  | "Rejalashtirilgan"
  | "Tayyorgarlik bosqichida";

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
  englishName: string;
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
    level: GradeCategory | "Barcha sinflar";
    note: string;
  }[];
}

export type ResearchCategory =
  | "Ilmiy loyiha"
  | "Tadqiqot maqolasi"
  | "Taqdimot va natija";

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
  isSample: true;
}

export type TechCategory =
  | "Dasturlash"
  | "Sun'iy intellekt"
  | "Hackathon"
  | "Fizika va dasturlash";

export interface TechProject {
  id: string;
  title: string;
  category: TechCategory;
  stack: string[];
  summary: string;
  objective: string;
  stage: string;
  isSample: true;
}

export type AcademicCategory =
  | "Qo‘shimcha darslar"
  | "Seminarlar"
  | "Master-klasslar"
  | "Kitoblar va resurslar"
  | "Mantiqiy fikrlash";

export interface AcademicProgram {
  id: string;
  title: string;
  category: AcademicCategory;
  audience: GradeCategory | "Barcha sinflar";
  scheduleFormat: string;
  summary: string;
  outcomes: string[];
  isSample: true;
}

export type EventCategory =
  | "NOVA tadbiri"
  | "Maktablararo hamkorlik"
  | "Xalqaro tanlov";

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

export interface TeamDepartment {
  id: string;
  name: string;
  roleTitle: string;
  focus: string;
  responsibilities: string[];
  statusLabel: string;
  isSample: true;
}
