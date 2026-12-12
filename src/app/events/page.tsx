import type { Metadata } from "next";
import { EventsClient } from "@/components/events/EventsClient";

export const metadata: Metadata = {
  title: "Events",
  description:
    "NOVA academic events, inter-school collaborations, and international competition briefings.",
};

export default function EventsPage() {
  return <EventsClient />;
}
