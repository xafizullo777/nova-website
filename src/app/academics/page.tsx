import type { Metadata } from "next";
import { AcademicsClient } from "@/components/academics/AcademicsClient";

export const metadata: Metadata = {
  title: "Academic Programs",
  description:
    "Seminars, olympiad preparation tracks, logic workshops, and guided research clinics at NOVA.",
};

export default function AcademicsPage() {
  return <AcademicsClient />;
}
