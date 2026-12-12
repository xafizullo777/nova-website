import type { Metadata } from "next";
import React from "react";
import { TechnologyClient } from "@/components/technology/TechnologyClient";

export const metadata: Metadata = {
  title: "Texnologiya",
  description:
    "Dasturlash loyihalari, sun'iy intellekt, hackathonlar hamda fizika va dasturlashga oid innovatsiyalar.",
};

export default function TechnologyPage() {
  return <TechnologyClient />;
}
