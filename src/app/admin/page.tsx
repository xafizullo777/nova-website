import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Console",
  description:
    "NOVA Executive Council console for membership reviews and official society announcements.",
};

export default function AdminPage() {
  return <AdminDashboardClient />;
}
