"use client";

export type AppTheme = "light" | "dark";

let memoryTheme: AppTheme | null = null;

export function getTheme(): AppTheme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function getStoredTheme(): AppTheme | null {
  if (memoryTheme) return memoryTheme;
  try {
    const saved = localStorage.getItem("data-theme");
    if (saved === "light" || saved === "dark") {
      memoryTheme = saved;
      return saved;
    }
  } catch {
    // Storage may be unavailable in private browsing or restricted contexts.
  }
  return null;
}

export function setAppTheme(next: AppTheme): void {
  memoryTheme = next;
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("data-theme", next);
  } catch {
    // Storage may be unavailable in private browsing or restricted contexts.
  }
}
