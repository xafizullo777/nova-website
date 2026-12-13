import type { Metadata } from "next";
import { ResearchClient } from "@/components/research/ResearchClient";

export const metadata: Metadata = {
  title: "Tadqiqotlar va Ilmiy Loyihalar",
  description:
    "NOVA Science & Olympiad Society — o'quvchilarning Admin tasdig'idan o'tgan ilmiy maqolalari, loyihalari va taqdimotlari.",
};

export default function ResearchPage() {
  return <ResearchClient />;
}
