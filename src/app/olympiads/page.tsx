import type { Metadata } from "next";
import React from "react";
import { OlympiadsClient } from "@/components/olympiads/OlympiadsClient";

export const metadata: Metadata = {
  title: "Olimpiadalar",
  description:
    "Matematika, Fizika, Ingliz tili va Dasturlash fanlari bo‘yicha 5–6, 7–8 va 9–11-sinf olimpiada formatlari.",
};

export default function OlympiadsPage() {
  return <OlympiadsClient />;
}
