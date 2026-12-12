import type { Metadata } from "next";
import React from "react";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Biz haqimizda",
  description:
    "NOVA Science & Olympiad Society missiyasi, to‘rt qadriyati va platforma rivojlanish yo‘l xaritasi.",
};

export default function AboutPage() {
  return <AboutClient />;
}
