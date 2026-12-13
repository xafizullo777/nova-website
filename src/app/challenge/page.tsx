import React from "react";
import type { Metadata } from "next";
import { ChallengeClient } from "@/components/challenge/ChallengeClient";

export const metadata: Metadata = {
  title: "Haftalik Challenge",
  description:
    "NOVA Science & Olympiad Society — har haftalik olimpiada masalalari va reyting ballari.",
};

export default function ChallengePage() {
  return <ChallengeClient />;
}
