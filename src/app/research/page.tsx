import type { Metadata } from "next";
import { ResearchClient } from "@/components/research/ResearchClient";

export const metadata: Metadata = {
  title: "Research & Innovation",
  description:
    "Student scientific research, academic papers, AI experiments, and engineering prototypes at NOVA.",
};

export default function ResearchPage() {
  return <ResearchClient />;
}
