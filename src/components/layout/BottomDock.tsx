"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Trophy,
  BookOpen,
  FlaskConical,
  Calendar,
  Users,
  Sparkles,
} from "lucide-react";

const DOCK_ITEMS = [
  { label: "Home", href: "/", icon: Home, mobile: true },
  { label: "Olympiads", href: "/olympiads", icon: Trophy, mobile: true },
  { label: "Subjects", href: "/departments", icon: BookOpen, mobile: true },
  { label: "Research", href: "/research", icon: FlaskConical, mobile: true },
  { label: "Events", href: "/events", icon: Calendar, mobile: false },
  { label: "Leadership", href: "/leadership", icon: Users, mobile: false },
  { label: "Join", href: "/membership", icon: Sparkles, mobile: true },
];

export function BottomDock() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/departments") {
      return pathname === "/departments" || pathname.startsWith("/subjects");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-5">
      <nav
        aria-label="Quick Floating Navigation"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-nova-navy/10 bg-white/88 p-1.5 shadow-dock backdrop-blur-xl dark:border-white/15 dark:bg-[#101B32]/90"
      >
        {DOCK_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`${
                item.mobile ? "inline-flex" : "hidden md:inline-flex"
              } items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all duration-200 nova-focus-ring sm:px-3.5 ${
                active
                  ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                  : "text-nova-navy/70 hover:bg-nova-navy/[0.06] hover:text-nova-navy dark:text-white/75 dark:hover:bg-white/10 dark:hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
              <span className="hidden xs:inline sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
