import type { Metadata } from "next";
import { DepartmentsClient } from "@/components/departments/DepartmentsClient";

export const metadata: Metadata = {
  title: "Departments",
  description:
    "Explore NOVA academic departments: Mathematics, Physics, English, and Programming across Grades 5–11.",
};

export default function DepartmentsPage() {
  return <DepartmentsClient />;
}
