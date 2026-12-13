"use client";

import { useEffect, useState, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "@once-ui-system/core";
import { Link, routing, usePathname, useRouter } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import { routes, display } from "@/resources";
import { KIcon } from "./Icons";
import styles from "./MobileNav.module.scss";

const items = [
  { path: "/", key: "home", icon: "home" },
  { path: "/about", key: "about", icon: "user" },
  { path: "/work", key: "work", icon: "grid" },
  { path: "/contact", key: "contact", icon: "mail" },
] as const;

export function MobileNav() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { setTheme } = useTheme();
  const [current, setCurrent] = useState("light");

  useEffect(() => {
    const read = () => setCurrent(document.documentElement.getAttribute("data-theme") || "light");
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    return () => observer.disconnect();
  }, []);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  const switchLanguage = () => {
    const index = routing.locales.indexOf(locale as Locale);
    const next = routing.locales[(index + 1) % routing.locales.length];
    startTransition(() => {
      router.replace(pathname || "/", { locale: next });
    });
  };

  return (
    <nav className={styles.mnav} aria-label={t("karma.nav.mobileMenu")}>
      {items
        .filter((item) => routes[item.path as keyof typeof routes])
        .map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={isActive(item.path) ? styles.on : undefined}
            aria-current={isActive(item.path) ? "page" : undefined}
          >
            <KIcon name={item.icon} size={18} />
            <span>{t(`nav.${item.key}`)}</span>
          </Link>
        ))}
      <span className={styles.sep} />
      {display.themeSwitcher && (
        <button
          type="button"
          aria-label={t("karma.nav.toggleTheme")}
          onClick={() => setTheme(current === "dark" ? "light" : "dark")}
        >
          <KIcon name={current === "dark" ? "sun" : "moon"} size={18} />
        </button>
      )}
      {routing.locales.length > 1 && (
        <button
          type="button"
          className={styles.lang}
          aria-label={t("karma.nav.switchLanguage")}
          onClick={switchLanguage}
          disabled={isPending}
        >
          {locale.toUpperCase()}
        </button>
      )}
    </nav>
  );
}
