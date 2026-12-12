import type { Metadata } from "next";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "About NOVA",
  description:
    "Mission, vision, and guiding principles of NOVA Science & Olympiad Society.",
};

export default function AboutPage() {
  return <AboutClient />;
}
