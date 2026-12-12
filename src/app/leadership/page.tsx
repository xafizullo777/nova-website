import type { Metadata } from "next";
import { LeadershipClient } from "@/components/leadership/LeadershipClient";

export const metadata: Metadata = {
  title: "Leadership",
  description:
    "Official governance structure and leadership divisions of NOVA Science & Olympiad Society.",
};

export default function LeadershipPage() {
  return <LeadershipClient />;
}
