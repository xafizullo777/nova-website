import type { Metadata } from "next";
import { LessonsClient } from "@/components/lessons/LessonsClient";

export const metadata: Metadata = {
  title: "Darslar va Video Yechimlar",
  description:
    "NOVA — Matematika, Fizika, Ingliz tili va Dasturlash bo'yicha video darslar, olimpiada yechimlari va konspektlar.",
};

export default function LessonsPage() {
  return <LessonsClient />;
}
