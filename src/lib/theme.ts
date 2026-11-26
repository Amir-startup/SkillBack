"use client";

import { useEffect, useState } from "react";

export type Theme = "dark" | "light";

const THEME_KEY = "skillback-theme";

export function getStoredTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const saved = localStorage.getItem(THEME_KEY);
  return saved === "light" ? "light" : "dark";
}

export function applyTheme(theme: Theme) {
  if (typeof window === "undefined") return;
  localStorage.setItem(THEME_KEY, theme);
  document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event("skillback-theme-change"));
}

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>("dark");

  useEffect(() => {
    const current = getStoredTheme();
    setThemeState(current);
    document.documentElement.setAttribute("data-theme", current);

    const onThemeChange = () => {
      setThemeState(getStoredTheme());
    };

    window.addEventListener("skillback-theme-change", onThemeChange);
    return () => window.removeEventListener("skillback-theme-change", onThemeChange);
  }, []);

  const setTheme = (next: Theme) => {
    setThemeState(next);
    applyTheme(next);
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  };

  return { theme, setTheme, toggleTheme };
}
