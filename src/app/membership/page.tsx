import type { Metadata } from "next";
import { MembershipClient } from "@/components/membership/MembershipClient";

export const metadata: Metadata = {
  title: "Membership",
  description:
    "Learn how open NOVA student accounts and official NOVA Science & Olympiad Society membership work.",
};

export default function MembershipPage() {
  return <MembershipClient />;
}
