import type { Metadata } from "next";
import React from "react";
import { AcademicsClient } from "@/components/academics/AcademicsClient";

export const metadata: Metadata = {
  title: "Akademik ta'lim",
  description:
    "Qo‘shimcha darslar, seminarlar, master-klasslar, kitoblar va mantiqiy fikrlash mashg‘ulotlari.",
};

export default function AcademicsPage() {
  return <AcademicsClient />;
}
