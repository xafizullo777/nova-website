"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
  ArrowRight,
  ArrowUpRight,
  LogIn,
  LayoutDashboard,
  ShieldCheck,
} from "lucide-react";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { SubjectSticker } from "@/components/ui/SubjectSticker";
import { useTheme } from "./ThemeProvider";
import { useAuth } from "@/lib/auth/AuthProvider";
import { PRIMARY_NAV, SUBJECT_LINKS } from "@/data/navigation";
import type { SubjectSlug } from "@/types";

function getSlugFromHref(href: string): SubjectSlug {
  if (href.includes("physics")) return "physics";
  if (href.includes("english")) return "english";
  if (href.includes("programming")) return "programming";
  return "mathematics";
}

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
    <header className="sticky top-0 z-40 w-full border-b border-nova-navy/[0.07] bg-white/82 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1324]/85">
      <div className="nova-container flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        <Link
          href="/"
          className="nova-focus-ring shrink-0 rounded-xl"
          aria-label="NOVA Science & Olympiad Society Home"
        >
          <NovaLogo showSubtitle size="sm" />
        </Link>

        {/* Minimalist Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Motion / Visual Effects Toggle */}
          <button
            type="button"
            onClick={toggleEffects}
            aria-pressed={effectsEnabled}
            title={
              effectsEnabled
                ? "Visual effects enabled (click to reduce)"
                : "Reduced effects mode (click to enable)"
            }
            aria-label={
              effectsEnabled ? "Disable motion effects" : "Enable motion effects"
            }
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors nova-focus-ring ${
              effectsEnabled
                ? "border-nova-gold/45 bg-nova-gold/12 text-nova-navy dark:border-nova-gold/40 dark:bg-nova-gold/15 dark:text-nova-gold"
                : "border-nova-navy/12 bg-white/75 text-nova-navy/50 dark:border-white/15 dark:bg-white/5 dark:text-white/45"
            }`}
          >
            <Sparkles className="h-4 w-4" />
          </button>

          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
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

          {/* Auth / Portal Pill */}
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
              <span>{user.role === "admin" ? "Admin" : "Dashboard"}</span>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-white/85 px-3.5 py-2 text-xs font-semibold text-nova-navy transition hover:border-nova-blue/40 hover:text-nova-blue dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-nova-gold/50 nova-focus-ring"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign In</span>
              </Link>
              <Link
                href="/membership"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-nova-navy dark:bg-nova-gold dark:text-nova-navy dark:hover:bg-nova-gold-soft nova-focus-ring"
              >
                <span>Join NOVA</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </>
          )}

          {/* Full Directory Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-nova-navy/12 bg-white/75 px-3 text-xs font-semibold text-nova-navy hover:border-nova-blue/40 transition-colors dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-nova-gold/50 nova-focus-ring"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {/* Slide-down Full Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
            className="overflow-hidden border-t border-nova-navy/10 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-[#0B1324]/95"
          >
            <div className="nova-container max-h-[82vh] space-y-6 overflow-y-auto py-6">
              {/* Portal Quick Access */}
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-1.5 rounded-full bg-nova-blue px-4 py-2 text-xs font-bold text-white dark:bg-nova-gold dark:text-nova-navy"
                >
                  <LayoutDashboard className="h-3.5 w-3.5" />
                  Student Dashboard
                </Link>
                {(user?.role === "admin" || !isLiveBackend) && (
                  <Link
                    href="/admin"
                    className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-nova-gold" />
                    Admin Console
                  </Link>
                )}
                <Link
                  href="/verify"
                  className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 bg-[#F5F6FA] px-4 py-2 text-xs font-bold text-nova-navy dark:border-white/15 dark:bg-white/10 dark:text-white"
                >
                  <Award className="h-3.5 w-3.5 text-nova-gold" />
                  Verify Certificate
                </Link>
                {!user && (
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1.5 rounded-full border border-nova-navy/15 px-4 py-2 text-xs font-bold text-nova-navy dark:border-white/15 dark:text-white"
                  >
                    <LogIn className="h-3.5 w-3.5" />
                    Sign In / Create Account
                  </Link>
                )}
              </div>

              <div>
                <p className="mb-3 px-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
                  Explore NOVA
                </p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {PRIMARY_NAV.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                          active
                            ? "bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                            : "bg-nova-navy/[0.03] text-nova-navy/85 hover:bg-nova-blue/10 hover:text-nova-blue dark:bg-white/[0.04] dark:text-white/85 dark:hover:bg-white/10"
                        }`}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  <Link
                    href="/academics"
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      pathname === "/academics"
                        ? "bg-nova-blue text-white dark:bg-nova-gold dark:text-nova-navy"
                        : "bg-nova-navy/[0.03] text-nova-navy/85 hover:bg-nova-blue/10 hover:text-nova-blue dark:bg-white/[0.04] dark:text-white/85 dark:hover:bg-white/10"
                    }`}
                  >
                    Academics
                  </Link>
                </div>
              </div>

              <div className="border-t border-nova-navy/10 pt-5 dark:border-white/10">
                <div className="mb-3 flex items-center justify-between px-1">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold">
                    Academic Pillars
                  </p>
                  <Link
                    href="/departments"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-nova-blue hover:underline dark:text-nova-gold"
                  >
                    All Departments
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {SUBJECT_LINKS.map((item) => {
                    const active = pathname === item.href;
                    const slug = getSlugFromHref(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`group flex items-center gap-3 rounded-2xl border p-3 transition-all ${
                          active
                            ? "border-nova-blue bg-nova-blue/8 dark:border-nova-gold dark:bg-nova-gold/12"
                            : "border-nova-navy/10 bg-white hover:border-nova-blue/40 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-nova-gold/40"
                        }`}
                      >
                        <SubjectSticker subject={slug} size="sm" />
                        <div className="min-w-0">
                          <div className="truncate text-sm font-bold text-nova-navy dark:text-white">
                            {item.label}
                          </div>
                          {item.description && (
                            <div className="truncate text-xs text-nova-navy/60 dark:text-white/60">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
