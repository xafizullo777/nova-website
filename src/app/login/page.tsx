import type { Metadata } from "next";
import { AuthView } from "@/components/auth/AuthView";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your NOVA Science & Olympiad Society Student Dashboard or Admin Console.",
};

export default function LoginPage() {
  return <AuthView mode="login" />;
}
