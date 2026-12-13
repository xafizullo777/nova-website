"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  effectsEnabled: boolean;
  toggleEffects: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  effectsEnabled: true,
  toggleEffects: () => {},
  mounted: false,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [effectsEnabled, setEffectsEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const storedTheme = localStorage.getItem("nova-theme") as Theme | null;
      if (storedTheme === "dark" || storedTheme === "light") {
        setTheme(storedTheme);
        document.documentElement.classList.toggle("dark", storedTheme === "dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      const storedEffects = localStorage.getItem("nova-effects");
      if (storedEffects === "off") {
        setEffectsEnabled(false);
        document.documentElement.classList.add("nova-reduced-effects");
      }
    } catch {
      // Safe fallback
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      try {
        localStorage.setItem("nova-theme", next);
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const toggleEffects = () => {
    setEffectsEnabled((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("nova-reduced-effects", !next);
      try {
        localStorage.setItem("nova-effects", next ? "on" : "off");
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{ theme, toggleTheme, effectsEnabled, toggleEffects, mounted }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
