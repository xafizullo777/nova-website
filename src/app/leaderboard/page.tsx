import React, { Suspense } from "react";
import type { Metadata } from "next";
import { LeaderboardClient } from "@/components/leaderboard/LeaderboardClient";

export const metadata: Metadata = {
  title: "Reyting & Sinflar bellashuvi",
  description:
    "NOVA Science & Olympiad Society — har bir sinf bo'yicha shaxsiy reyting va 5–11-sinflar o'rtasidagi Sinflar bellashuvi.",
};

export default function LeaderboardPage() {
  return (
    <Suspense
      fallback={
        <div className="nova-container py-12 text-center text-sm text-nova-navy/60 dark:text-white/60">
          Reyting yuklanmoqda...
        </div>
      }
    >
      <LeaderboardClient />
    </Suspense>
  );
}
