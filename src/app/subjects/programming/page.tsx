import type { Metadata } from "next";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "Programming",
  description: SUBJECTS.programming.shortDescription,
};

export default function ProgrammingPage() {
  return <SubjectPageView subject={SUBJECTS.programming} />;
}
