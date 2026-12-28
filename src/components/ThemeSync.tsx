"use client";

import { useLayoutEffect } from "react";
import { style } from "@/resources";
import { getStoredTheme } from "@/lib/theme";

const staticStyleAttrs: Record<string, string> = {
  brand: style.brand,
  accent: style.accent,
  neutral: style.neutral,
  solid: style.solid,
  "solid-style": style.solidStyle,
  border: style.border,
  surface: style.surface,
  transition: style.transition,
  scaling: style.scaling,
};

function readStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function resolveTheme(themeValue: string | null): "dark" | "light" {
  if (themeValue === "light" || themeValue === "dark") return themeValue;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyThemeAttrs(): void {
  const root = document.documentElement;
  for (const [key, fallback] of Object.entries(staticStyleAttrs)) {
    const saved = readStorage(`data-${key}`);
    root.setAttribute(`data-${key}`, saved || fallback);
  }
  root.setAttribute("data-theme", resolveTheme(getStoredTheme()));
}

export function ThemeSync({ locale }: { locale: string }) {
  useLayoutEffect(() => {
    applyThemeAttrs();
  }, [locale]);

  useLayoutEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!getStoredTheme()) {
        document.documentElement.setAttribute("data-theme", mq.matches ? "dark" : "light");
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return null;
}
