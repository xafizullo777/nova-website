"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Bot,
  Calendar,
  Home,
  Menu,
  Medal,
  PlayCircle,
  Target,
  Moon,
  Sparkles,
  Sun,
  Trophy,
  UserPlus,
  X,
  LogIn,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { useTheme } from "./ThemeProvider";
import { useAuth } from "@/lib/auth/AuthProvider";

const CORE_LINKS = [
  { label: "Bosh sahifa", href: "/", icon: Home },
  { label: "Olimpiadalar", href: "/olympiads", icon: Trophy },
  { label: "Reyting & Sinflar", href: "/leaderboard", icon: Medal },
  { label: "Haftalik Challenge", href: "/challenge", icon: Target },
  { label: "NOVA AI Ustoz", href: "/ai-ustoz", icon: Bot },
  { label: "Darslar va Video", href: "/lessons", icon: PlayCircle },
  { label: "Imtihonlar kalendari", href: "/events", icon: Calendar },
  { label: "Sertifikat tekshirish", href: "/verify", icon: Award },
  { label: "A'zo bo'lish", href: "/membership", icon: UserPlus },
  { label: "O'quvchi kabineti", href: "/dashboard", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, effectsEnabled, toggleEffects, mounted } =
    useTheme();
  const { user, isLiveBackend } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-nova-navy/[0.07] bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1324]/90">
      <div className="nova-container flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        <Link
          href="/"
          className="nova-focus-ring shrink-0 rounded-xl"
          aria-label="NOVA Bosh sahifa"
        >
          <NovaLogo showSubtitle size="sm" />
        </Link>

        {/* Minimalist Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleEffects}
            aria-pressed={effectsEnabled}
            title={
              effectsEnabled ? "Animatsiyalar yoqilgan" : "Animatsiyalar o'chirilgan"
            }
            aria-label="Animatsiyalarni almashtirish"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors nova-focus-ring ${
              effectsEnabled
                ? "border-nova-gold/45 bg-nova-gold/12 text-nova-navy dark:border-nova-gold/40 dark:bg-nova-gold/15 dark:text-nova-gold"
                : "border-nova-navy/12 bg-white/75 text-nova-navy/50 dark:border-white/15 dark:bg-white/5 dark:text-white/45"
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Yorug' rejim" : "Tungi rejim"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-nova-navy/12 bg-white/75 text-nova-navy hover:border-nova-blue/40 hover:text-nova-blue transition-colors dark:border-white/15 dark:bg-white/5 dark:text-nova-gold dark:hover:border-nova-gold/50 nova-focus-ring"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Moon className="h-4 w-4 opacity-50" />
            )}
          </button>

          {user ? (
            <Link
              href={user.role === "admin" ? "/admin" : "/dashboard"}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft nova-focus-ring"
            >
              {user.role === "admin" ? (
                <ShieldCheck className="h-3.5 w-3.5" />
              ) : (
                <LayoutDashboard className="h-3.5 w-3.5" />
              )}
              <span>{user.role === "admin" ? "Admin" : "Kabinet"}</span>
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft nova-focus-ring"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Kirish</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-nova-navy/12 bg-white/75 px-3 text-xs font-semibold text-nova-navy hover:border-nova-blue/40 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-nova-gold/50 nova-focus-ring"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Menyu</span>
          </button>
        </div>
      </div>

      {/* Clean Slide-Down Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-nova-navy/10 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1324]/95"
          >
            <div className="nova-container space-y-4 py-5">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {CORE_LINKS.filter((item) => !(pathname.startsWith("/exams/") && item.href === "/ai-ustoz")).map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                        active
                          ? "bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                          : "bg-nova-navy/[0.04] text-nova-navy hover:bg-nova-blue/10 hover:text-nova-blue dark:bg-white/[0.05] dark:text-white dark:hover:bg-white/10"
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}

                {(user?.role === "admin" || !isLiveBackend) && (
                  <Link
                    href="/admin"
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition-colors ${
                      pathname === "/admin"
                        ? "bg-nova-gold text-nova-navy"
                        : "border border-nova-gold/40 bg-nova-gold/10 text-nova-navy hover:bg-nova-gold/20 dark:text-nova-gold"
                    }`}
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    <span>Admin panel</span>
                  </Link>
                )}

                {!user && (
                  <Link
                    href="/login"
                    className="flex items-center gap-3 rounded-2xl border border-nova-navy/15 px-4 py-3 text-sm font-bold text-nova-navy transition hover:border-nova-blue dark:border-white/15 dark:text-white"
                  >
                    <LogIn className="h-4 w-4 shrink-0" />
                    <span>Kirish / Ro&apos;yxatdan o&apos;tish</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
