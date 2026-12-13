import type { Metadata } from "next";
import { AuthView } from "@/components/auth/AuthView";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Create an open NOVA student account for Grades 5–11 to register for olympiads and apply for membership.",
};

export default function SignUpPage() {
  return <AuthView mode="signup" />;
}
