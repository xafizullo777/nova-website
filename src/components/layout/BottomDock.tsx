"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Bot,
  Calendar,
  GraduationCap,
  Home,
  LayoutDashboard,
  LayoutGrid,
  Medal,
  Microscope,
  PlayCircle,
  School,
  ShieldCheck,
  Target,
  Trophy,
  Send,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { isStaffRole } from "@/lib/auth/roles";

export function BottomDock() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [moreOpen, setMoreOpen] = useState(false);

  const isAdmin = isStaffRole(user?.role);

  // Close drawer on route change or Escape
  useEffect(() => {
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMoreOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [moreOpen]);

  const dockItems = [
    { label: "Bosh", href: "/", icon: Home },
    { label: "Olimpiada", href: "/olympiads", icon: Trophy },
    { label: "Reyting", href: "/leaderboard", icon: Medal },
    { label: "Challenge", href: "/challenge", icon: Target },
  ];

  const moreItems = [
    { label: "Darslar", href: "/lessons", icon: PlayCircle },
    { label: "Sinflar", href: "/leaderboard?tab=classes", icon: School },
    { label: "Taqvim", href: "/events", icon: Calendar },
    { label: "Sertifikat", href: "/verify", icon: Award },
    { label: "Tadqiqot", href: "/research", icon: Microscope },
    { label: "AI Ustoz", href: "/ai-ustoz", icon: Bot },
    { label: "Jamoa", href: "/leadership", icon: GraduationCap },
    { label: "Telegram", href: "https://t.me/Nova_olympiad", icon: Send, external: true },
    {
      label: isAdmin ? "Admin" : "Kabinet",
      href: isAdmin ? "/admin" : "/dashboard",
      icon: isAdmin ? ShieldCheck : LayoutDashboard,
    },
  ];

  const isActive = (href: string) => {
    const cleanHref = href.split("?")[0];
    if (cleanHref === "/") return pathname === "/";
    return pathname === cleanHref || pathname.startsWith(`${cleanHref}/`);
  };

  if (pathname.startsWith("/exams/")) return null;

  return (
    <>
      {moreOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMoreOpen(false)}
          className="fixed inset-0 z-40 bg-nova-navy/35 backdrop-blur-[2px] transition-opacity"
        />
      )}

      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex flex-col items-center gap-2.5 px-3 sm:bottom-5">
        {moreOpen && (
          <div
            role="dialog"
            aria-label="Qo'shimcha bo'limlar"
            className="pointer-events-auto w-full max-w-[360px] rounded-[28px] border border-nova-navy/10 bg-white/98 p-3.5 shadow-2xl backdrop-blur-xl dark:border-white/15 dark:bg-[#101B32]/98"
          >
            <div className="grid grid-cols-3 gap-2">
              {moreItems.map((item) => {
                const Icon = item.icon;
                const isExternal = "external" in item && Boolean(item.external);
                const active =
                  !isExternal && !item.href.includes("?") && isActive(item.href);
                const cardClass = `flex flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3.5 text-center transition-all duration-150 nova-focus-ring ${
                  active
                    ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                    : "bg-nova-navy/[0.04] text-nova-navy hover:bg-nova-navy/[0.09] dark:bg-white/[0.06] dark:text-white/90 dark:hover:bg-white/[0.12]"
                }`;

                if (isExternal) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMoreOpen(false)}
                      className={cardClass}
                    >
                      <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
                      <span className="text-[11px] font-bold leading-tight">
                        {item.label}
                      </span>
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMoreOpen(false)}
                    className={cardClass}
                  >
                    <Icon className="h-5 w-5 shrink-0" strokeWidth={2} />
                    <span className="text-[11px] font-bold leading-tight">
                      {item.label}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        <nav
          aria-label="Tezkor navigatsiya"
          className="pointer-events-auto flex items-center gap-0.5 rounded-full border border-nova-navy/15 bg-white/95 p-1.5 shadow-dock backdrop-blur-xl dark:border-white/15 dark:bg-[#101B32]/95 sm:gap-1"
        >
          {dockItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href) && !moreOpen;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMoreOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex flex-col items-center justify-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all duration-200 nova-focus-ring sm:flex-row sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
                  active
                    ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                    : "text-nova-navy/80 hover:bg-nova-navy/[0.06] hover:text-nova-navy dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" strokeWidth={2.2} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen((prev) => !prev)}
            aria-expanded={moreOpen}
            aria-label="Ko'proq bo'limlar"
            className={`inline-flex flex-col items-center justify-center gap-0.5 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition-all duration-200 nova-focus-ring sm:flex-row sm:gap-1.5 sm:px-3.5 sm:py-2 sm:text-xs ${
              moreOpen
                ? "bg-nova-navy text-white shadow-sm dark:bg-white dark:text-nova-navy"
                : "text-nova-navy/80 hover:bg-nova-navy/[0.06] hover:text-nova-navy dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
            }`}
          >
            {moreOpen ? (
              <X className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" strokeWidth={2.4} />
            ) : (
              <LayoutGrid className="h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5" strokeWidth={2.2} />
            )}
            <span>Ko&apos;proq</span>
          </button>
        </nav>
      </div>
    </>
  );
}
