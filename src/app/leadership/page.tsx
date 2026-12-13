import type { Metadata } from "next";
import { LeadershipClient } from "@/components/leadership/LeadershipClient";

export const metadata: Metadata = {
  title: "Jamoa va Mentorlar",
  description:
    "NOVA Science & Olympiad Society — rahbariyat, olimpiada mas'ullari, mentorlar va koordinatorlar jamoasi.",
};

export default function LeadershipPage() {
  return <LeadershipClient />;
}
