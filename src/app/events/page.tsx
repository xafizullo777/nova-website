import type { Metadata } from "next";
import React from "react";
import { EventsClient } from "@/components/events/EventsClient";

export const metadata: Metadata = {
  title: "Tadbirlar",
  description:
    "NOVA tadbirlari, maktablararo hamkorlik, xalqaro tanlovlar va akademik tadbirlar taqvimi.",
};

export default function EventsPage() {
  return <EventsClient />;
}
