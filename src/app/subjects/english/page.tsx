import type { Metadata } from "next";
import React from "react";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "Ingliz tili",
  description: SUBJECTS.english.shortDescription,
};

export default function EnglishPage() {
  return <SubjectPageView subject={SUBJECTS.english} />;
}
