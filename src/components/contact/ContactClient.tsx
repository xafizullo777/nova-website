"use client";

import { useState } from "react";
import {
  Mail,
  MessageSquare,
  Building2,
  CheckCircle2,
  Send,
  Shield,
  Clock,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/MotionPrimitives";

const INQUIRY_TOPICS = [
  "Olympiad Participation",
  "Official NOVA Membership",
  "Research & Faculty Mentorship",
  "Inter-School Collaboration",
  "Platform & Technical Support",
];

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div>
      <PageHero
        eyebrow="Communications"
        title="Contact NOVA"
        description="Reach the NOVA Science & Olympiad Society administration for olympiad inquiries, faculty mentorship, inter-school partnerships, or student support."
        badgeText="Institutional Desk"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Cards */}
          <div className="space-y-5 lg:col-span-5">
            <FadeIn>
              <div className="rounded-2xl border border-nova-navy/10 bg-white p-6 dark:border-white/10 dark:bg-nova-navy-light/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nova-blue/15 text-nova-blue dark:text-nova-gold">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-blue dark:text-nova-gold">
                      Society Office
                    </p>
                    <h2 className="font-serif text-lg font-bold text-nova-navy dark:text-nova-white">
                      NOVA Science &amp; Olympiad Society
                    </h2>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-nova-navy/75 dark:text-nova-white/75">
                  School-wide academic organization coordinating Mathematics,
                  Physics, English, Programming, scientific research, and
                  academic olympiads for Grades 5–11.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.05}>
              <div className="rounded-2xl border border-nova-navy/10 bg-white p-6 dark:border-white/10 dark:bg-nova-navy-light/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nova-gold/15 text-nova-gold">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/55 dark:text-nova-white/55">
                      Official Correspondence
                    </p>
                    <h3 className="font-serif text-base font-bold text-nova-navy dark:text-nova-white">
                      Events &amp; Communications Division
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-nova-navy/75 dark:text-nova-white/75">
                  Official institutional email and school office channels will
                  be published here once verified by the NOVA Executive Council.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="rounded-2xl border border-nova-navy/10 bg-white p-6 dark:border-white/10 dark:bg-nova-navy-light/50">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nova-cyan/15 text-nova-blue dark:text-nova-cyan">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-nova-navy/55 dark:text-nova-white/55">
                      Response Standard
                    </p>
                    <h3 className="font-serif text-base font-bold text-nova-navy dark:text-nova-white">
                      Academic Inquiries
                    </h3>
                  </div>
                </div>
                <p className="mt-3 text-sm text-nova-navy/75 dark:text-nova-white/75">
                  Messages regarding olympiad rules, inter-school invitations,
                  and research supervision are routed directly to the relevant
                  Division Director.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-7">
            <FadeIn delay={0.08}>
              <div className="rounded-3xl border border-nova-navy/10 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-nova-navy-light/55 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <MessageSquare className="h-5 w-5 text-nova-gold" />
                    <h2 className="font-serif text-2xl font-bold text-nova-navy dark:text-nova-white">
                      Send an Inquiry
                    </h2>
                  </div>
                  <Badge variant="blue">Direct Message UI</Badge>
                </div>

                {sent ? (
                  <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-8 text-center">
                    <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-500" />
                    <h3 className="mt-3 font-serif text-xl font-bold text-nova-navy dark:text-nova-white">
                      Message Draft Confirmed
                    </h3>
                    <p className="mt-2 text-sm text-nova-navy/75 dark:text-nova-white/75">
                      Thank you, <strong>{name}</strong>. Your inquiry under{" "}
                      <strong>{topic}</strong> has been validated in the
                      interface. Live database persistence will connect in the
                      Supabase backend phase.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setName("");
                        setEmail("");
                        setMessage("");
                      }}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl border border-nova-navy/15 px-4 py-2 text-xs font-semibold text-nova-navy transition hover:border-nova-gold dark:border-white/15 dark:text-nova-white"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-nova-white/70"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-transparent px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-gold dark:border-white/15 dark:text-nova-white"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-nova-white/70"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-transparent px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-gold dark:border-white/15 dark:text-nova-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-nova-white/70"
                      >
                        Department / Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-white px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-gold dark:border-white/15 dark:bg-nova-navy dark:text-nova-white"
                      >
                        {INQUIRY_TOPICS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-nova-navy/70 dark:text-nova-white/70"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your question or proposal clearly..."
                        className="mt-1.5 w-full rounded-xl border border-nova-navy/15 bg-transparent px-4 py-2.5 text-sm text-nova-navy outline-none transition focus:border-nova-gold dark:border-white/15 dark:text-nova-white"
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <p className="inline-flex items-center gap-1.5 text-xs text-nova-navy/55 dark:text-nova-white/55">
                        <Shield className="h-3.5 w-3.5 text-nova-gold" />
                        No personal data is stored until backend activation.
                      </p>
                      <Button type="submit" variant="gold" size="md">
                        Submit Inquiry
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </div>
  );
}
