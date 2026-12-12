import type { Metadata } from "next";
import React from "react";
import { SUBJECTS } from "@/data/subjects";
import { SubjectPageView } from "@/components/subjects/SubjectPageView";

export const metadata: Metadata = {
  title: "Fizika",
  description: SUBJECTS.physics.shortDescription,
};

export default function PhysicsPage() {
  return <SubjectPageView subject={SUBJECTS.physics} />;
}
