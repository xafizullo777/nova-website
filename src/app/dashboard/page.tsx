import type { Metadata } from "next";
import { StudentDashboardClient } from "@/components/dashboard/StudentDashboardClient";

export const metadata: Metadata = {
  title: "Student Dashboard",
  description:
    "Manage your NOVA olympiad registrations, membership status, announcements, and student profile.",
};

export default function DashboardPage() {
  return <StudentDashboardClient />;
}
