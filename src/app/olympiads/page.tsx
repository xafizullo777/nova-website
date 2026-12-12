import type { Metadata } from "next";
import { OlympiadsClient } from "@/components/olympiads/OlympiadsClient";

export const metadata: Metadata = {
  title: "Olympiads",
  description:
    "Academic olympiads across Mathematics, Physics, English, and Programming for Grades 5–11.",
};

export default function OlympiadsPage() {
  return <OlympiadsClient />;
}
