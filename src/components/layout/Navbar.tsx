"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
  ArrowUpRight,
} from "lucide-react";
import { NovaLogo } from "@/components/ui/NovaLogo";
import { useTheme } from "./ThemeProvider";
import { PRIMARY_NAV, SUBJECT_LINKS } from "@/data/navigation";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [subjectsOpen, setSubjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setSubjectsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setSubjectsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isSubjectActive = pathname.startsWith("/subjects");

  return (
    <header className="sticky top-0 z-40 w-full border-b border-nova-navy/10 dark:border-white/10 bg-nova-white/85 dark:bg-nova-navy-deep/85 backdrop-blur-lg">
      <div className="nova-container flex h-16 sm:h-20 items-center justify-between gap-4">
        <Link
          href="/"
          className="nova-focus-ring rounded-xl"
          aria-label="NOVA bosh sahifasiga o‘tish"
        >
          <NovaLogo showSubtitle size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Asosiy navigatsiya"
          className="hidden xl:flex items-center gap-1"
        >
          <Link
            href="/"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors nova-focus-ring ${
              pathname === "/"
                ? "text-nova-blue dark:text-nova-gold bg-nova-blue/8 dark:bg-nova-gold/10"
                : "text-nova-navy/80 dark:text-nova-white/80 hover:text-nova-navy dark:hover:text-white hover:bg-nova-navy/5 dark:hover:bg-white/5"
            }`}
          >
            Bosh sahifa
          </Link>

          <Link
            href="/olympiads"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors nova-focus-ring ${
              pathname === "/olympiads"
                ? "text-nova-blue dark:text-nova-gold bg-nova-blue/8 dark:bg-nova-gold/10"
                : "text-nova-navy/80 dark:text-nova-white/80 hover:text-nova-navy dark:hover:text-white hover:bg-nova-navy/5 dark:hover:bg-white/5"
            }`}
          >
            Olimpiadalar
          </Link>

          {/* Subjects Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setSubjectsOpen((prev) => !prev)}
              aria-expanded={subjectsOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors nova-focus-ring ${
                isSubjectActive
                  ? "text-nova-blue dark:text-nova-gold bg-nova-blue/8 dark:bg-nova-gold/10"
                  : "text-nova-navy/80 dark:text-nova-white/80 hover:text-nova-navy dark:hover:text-white hover:bg-nova-navy/5 dark:hover:bg-white/5"
              }`}
            >
              <span>Fanlar</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  subjectsOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {subjectsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  role="menu"
                  className="absolute left-0 mt-2 w-80 rounded-2xl border border-nova-navy/12 dark:border-white/15 bg-white dark:bg-nova-dark-surface p-2 shadow-academic-lg"
                >
                  {SUBJECT_LINKS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        role="menuitem"
                        className={`group flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 transition-colors nova-focus-ring ${
                          active
                            ? "bg-nova-blue/10 dark:bg-nova-gold/15"
                            : "hover:bg-nova-navy/5 dark:hover:bg-white/5"
                        }`}
                      >
                        <div>
                          <div className="text-sm font-semibold text-nova-navy dark:text-nova-white group-hover:text-nova-blue dark:group-hover:text-nova-gold">
                            {item.label}
                          </div>
                          {item.description && (
                            <p className="mt-0.5 text-xs text-nova-navy/65 dark:text-nova-white/65 leading-snug">
                              {item.description}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 mt-0.5 text-nova-navy/40 dark:text-white/40 group-hover:text-nova-blue dark:group-hover:text-nova-gold transition-colors" />
                      </Link>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {PRIMARY_NAV.slice(2).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors nova-focus-ring ${
                  active
                    ? "text-nova-blue dark:text-nova-gold bg-nova-blue/8 dark:bg-nova-gold/10"
                    : "text-nova-navy/80 dark:text-nova-white/80 hover:text-nova-navy dark:hover:text-white hover:bg-nova-navy/5 dark:hover:bg-white/5"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Yorug‘ rejimga o‘tish"
                : "Tungi rejimga o‘tish"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-nova-navy/12 dark:border-white/15 bg-white/70 dark:bg-white/5 text-nova-navy dark:text-nova-gold hover:border-nova-blue dark:hover:border-nova-gold transition-colors nova-focus-ring"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4 opacity-50" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Menyuni yopish" : "Menyuni ochish"}
            className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-nova-navy/12 dark:border-white/15 bg-white/70 dark:bg-white/5 text-nova-navy dark:text-nova-white hover:border-nova-blue dark:hover:border-nova-gold transition-colors nova-focus-ring"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile-First Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: "easeInOut" }}
            className="xl:hidden overflow-hidden border-t border-nova-navy/10 dark:border-white/10 bg-nova-white dark:bg-nova-navy-deep"
          >
            <div className="nova-container py-5 space-y-5 max-h-[82vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {PRIMARY_NAV.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        active
                          ? "bg-nova-navy text-nova-white dark:bg-nova-gold dark:text-nova-navy"
                          : "text-nova-navy/85 dark:text-nova-white/85 hover:bg-nova-navy/5 dark:hover:bg-white/10"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="border-t border-nova-navy/10 dark:border-white/10 pt-4">
                <p className="px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-nova-blue dark:text-nova-gold mb-2">
                  Asosiy fanlar
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SUBJECT_LINKS.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-xl border px-3.5 py-2.5 transition-colors ${
                          active
                            ? "border-nova-blue bg-nova-blue/10 dark:border-nova-gold dark:bg-nova-gold/15"
                            : "border-nova-navy/10 dark:border-white/10 hover:border-nova-blue/40 dark:hover:border-nova-gold/40"
                        }`}
                      >
                        <div className="text-sm font-semibold text-nova-navy dark:text-nova-white">
                          {item.label}
                        </div>
                        <div className="text-xs text-nova-navy/65 dark:text-nova-white/65 mt-0.5">
                          {item.description}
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
