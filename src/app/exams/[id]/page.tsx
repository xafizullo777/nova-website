import React from "react";
import type { Metadata } from "next";
import { SatExamRoomClient } from "@/components/exams/SatExamRoomClient";

export const metadata: Metadata = {
  title: "Onlayn Test | NOVA",
  description:
    "NOVA onlayn fan olimpiadasi imtihon xonasi (Anti-Cheat bilan).",
};

export const dynamic = "force-dynamic";

export default function ExamRoomPage({ params }: { params: { id: string } }) {
  return <SatExamRoomClient examId={params.id} />;
}
