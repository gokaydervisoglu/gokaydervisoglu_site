"use client";

import React, { useEffect, useState } from "react";
import { getTheme, setAppTheme, type AppTheme } from "@/lib/theme";
import { KIcon } from "./karma/Icons";
import styles from "./Header.module.scss";

export const ThemeToggle: React.FC = () => {
  const [currentTheme, setCurrentTheme] = useState<AppTheme>("dark");

  useEffect(() => {
    const read = () => setCurrentTheme(getTheme());
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const nextTheme: AppTheme = currentTheme === "light" ? "dark" : "light";

  return (
    <button
      type="button"
      className={`${styles.navBtn} ${styles.navIconBtn}`}
      onClick={() => setAppTheme(nextTheme)}
      aria-label={`Switch to ${nextTheme} mode`}
    >
      <KIcon name={currentTheme === "dark" ? "sun" : "moon"} size={16} />
    </button>
  );
};
