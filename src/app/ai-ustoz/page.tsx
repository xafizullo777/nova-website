import type { Metadata } from "next";
import { AiTutorClient } from "@/components/ai/AiTutorClient";

export const metadata: Metadata = {
  title: "NOVA AI Ustoz — Maktab va Olimpiada Fanlari Yordamchisi",
  description:
    "Matn, rasm va ovozli xabar orqali Matematika, Fizika, Kimyo, Biologiya, Informatika va Ingliz tili fanlaridan bosqichma-bosqich tushuntirish beruvchi NOVA AI Ustoz.",
};

export default function AiTutorPage() {
  return <AiTutorClient />;
}
