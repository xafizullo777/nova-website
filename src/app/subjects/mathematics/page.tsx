import type { Metadata } from "next";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "Mathematics",
  description: SUBJECTS.mathematics.shortDescription,
};

export default function MathematicsPage() {
  return <SubjectPageView subject={SUBJECTS.mathematics} />;
}
