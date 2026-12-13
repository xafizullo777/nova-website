import React, { Suspense } from "react";
import type { Metadata } from "next";
import { VerifyClient } from "@/components/verify/VerifyClient";

export const metadata: Metadata = {
  title: "Verify Certificate",
  description:
    "Verify the authenticity of any official NOVA Science & Olympiad Society certificate using its unique verification code.",
};

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <div className="nova-container py-16">
          <div className="h-48 animate-pulse rounded-3xl bg-nova-navy/10 dark:bg-white/10" />
        </div>
      }
    >
      <VerifyClient />
    </Suspense>
  );
}
