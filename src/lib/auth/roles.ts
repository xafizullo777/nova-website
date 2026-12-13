export type StaffRole =
  | "admin"
  | "exam_manager"
  | "mentor"
  | "content_manager"
  | "coordinator";

export type UserRole = "student" | "member" | StaffRole;

export type AdminTabKey =
  | "overview"
  | "staff_chat"
  | "team"
  | "olympiads"
  | "exams"
  | "challenges"
  | "lessons"
  | "research"
  | "calendar"
  | "memberships"
  | "certificates"
  | "announcements";

export function isStaffRole(role: string | null | undefined): role is StaffRole {
  return (
    role === "admin" ||
    role === "exam_manager" ||
    role === "mentor" ||
    role === "content_manager" ||
    role === "coordinator"
  );
}

export const ROLE_LABELS: Record<UserRole, string> = {
  student: "O'quvchi",
  member: "A'zo",
  admin: "Bosh Admin",
  exam_manager: "Olimpiada mas'uli",
  mentor: "Mentor",
  content_manager: "Media / Kontent mas'uli",
  coordinator: "Koordinator",
};

export const ROLE_PERMISSIONS_SUMMARY: Record<StaffRole, string> = {
  admin: "Barcha bo'limlar, sertifikatlar va jamoa rollari",
  exam_manager: "Olimpiadalar, Onlayn Testlar va Haftalik Challenge",
  mentor: "Darslar & Video, Haftalik Challenge va Tadqiqotlar",
  content_manager: "Darslar & Video, E'lonlar va Kalendar",
  coordinator: "A'zolik arizalari, Kalendar va Imtihon yo'qlamasi",
};

const TAB_ROLES: Record<AdminTabKey, StaffRole[]> = {
  overview: ["admin", "exam_manager", "mentor", "content_manager", "coordinator"],
  staff_chat: ["admin", "exam_manager", "mentor", "content_manager", "coordinator"],
  team: ["admin"],
  olympiads: ["admin", "exam_manager"],
  exams: ["admin", "exam_manager", "coordinator"],
  challenges: ["admin", "exam_manager", "mentor"],
  lessons: ["admin", "mentor", "content_manager"],
  research: ["admin", "mentor"],
  calendar: ["admin", "content_manager", "coordinator"],
  memberships: ["admin", "coordinator"],
  certificates: ["admin"],
  announcements: ["admin", "content_manager"],
};

export function canAccessAdminTab(
  role: UserRole | null | undefined,
  tab: AdminTabKey
): boolean {
  if (!isStaffRole(role)) return false;
  return TAB_ROLES[tab].includes(role);
}
