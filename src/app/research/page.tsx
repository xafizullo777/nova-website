import type { Metadata } from "next";
import React from "react";
import { ResearchClient } from "@/components/research/ResearchClient";

export const metadata: Metadata = {
  title: "Tadqiqotlar",
  description:
    "Ilmiy loyihalar, tadqiqot maqolalari, rahbar ustozlar va natijalar taqdimotlari.",
};

export default function ResearchPage() {
  return <ResearchClient />;
}
