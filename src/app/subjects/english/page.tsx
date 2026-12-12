import type { Metadata } from "next";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "English",
  description: SUBJECTS.english.shortDescription,
};

export default function EnglishPage() {
  return <SubjectPageView subject={SUBJECTS.english} />;
}
