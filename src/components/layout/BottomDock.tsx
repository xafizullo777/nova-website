"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Calendar,
  Home,
  LayoutDashboard,
  ShieldCheck,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/lib/auth/AuthProvider";

export function BottomDock() {
  const pathname = usePathname();
  const { user } = useAuth();

  const isAdmin = user?.role === "admin";
  const dockItems = [
    { label: "Bosh", href: "/", icon: Home, mobile: true },
    { label: "Olimpiada", href: "/olympiads", icon: Trophy, mobile: true },
    { label: "Kalendar", href: "/events", icon: Calendar, mobile: true },
    { label: "Sertifikat", href: "/verify", icon: Award, mobile: false },
    {
      label: isAdmin ? "Admin" : "Kabinet",
      href: isAdmin ? "/admin" : "/dashboard",
      icon: isAdmin ? ShieldCheck : LayoutDashboard,
      mobile: true,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3 sm:bottom-5">
      <nav
        aria-label="Tezkor navigatsiya"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-nova-navy/15 bg-white/95 p-1.5 shadow-dock backdrop-blur-xl dark:border-white/15 dark:bg-[#101B32]/95"
      >
        {dockItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`${
                item.mobile ? "inline-flex" : "hidden sm:inline-flex"
              } items-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold transition-all duration-200 nova-focus-ring sm:px-4 sm:text-xs ${
                active
                  ? "bg-nova-blue text-white shadow-sm dark:bg-nova-gold dark:text-nova-navy"
                  : "text-nova-navy/80 hover:bg-nova-navy/[0.06] hover:text-nova-navy dark:text-white/80 dark:hover:bg-white/10 dark:hover:text-white"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
