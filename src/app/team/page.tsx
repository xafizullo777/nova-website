import type { Metadata } from "next";
import React from "react";
import { TeamClient } from "@/components/team/TeamClient";

export const metadata: Metadata = {
  title: "NOVA jamoasi",
  description:
    "NOVA Science & Olympiad Society tashkiliy tuzilmasi, akademik kengash va yo‘nalish guruhlari.",
};

export default function TeamPage() {
  return <TeamClient />;
}
