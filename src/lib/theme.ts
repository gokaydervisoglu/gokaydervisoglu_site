"use client";

export type AppTheme = "light" | "dark";

export function getTheme(): AppTheme {
  if (typeof document === "undefined") return "dark";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setAppTheme(next: AppTheme): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem("data-theme", next);
  } catch {
    // Storage may be unavailable in private browsing or restricted contexts.
  }
}
