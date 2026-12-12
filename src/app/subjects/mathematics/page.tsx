import type { Metadata } from "next";
import React from "react";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "Matematika",
  description: SUBJECTS.mathematics.shortDescription,
};

export default function MathematicsPage() {
  return <SubjectPageView subject={SUBJECTS.mathematics} />;
}
