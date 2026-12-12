import type { Metadata } from "next";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact NOVA Science & Olympiad Society regarding olympiads, membership, research, or partnerships.",
};

export default function ContactPage() {
  return <ContactClient />;
}
