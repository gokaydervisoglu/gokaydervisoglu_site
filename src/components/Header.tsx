"use client";

import { useParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { useTranslations } from "next-intl";

import { routes, display } from "@/resources";
import { Link, routing, usePathname, useRouter } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import { ThemeToggle } from "./ThemeToggle";
import { MobileNav } from "./karma/MobileNav";
import { KIcon } from "./karma/Icons";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string;
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(min-width: 769px)");
    let intervalId: ReturnType<typeof setInterval> | undefined;

    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    const syncTimer = () => {
      if (mq.matches && intervalId === undefined) {
        updateTime();
        intervalId = setInterval(updateTime, 1000);
      } else if (!mq.matches && intervalId !== undefined) {
        clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    syncTimer();
    mq.addEventListener("change", syncTimer);

    return () => {
      mq.removeEventListener("change", syncTimer);
      if (intervalId !== undefined) clearInterval(intervalId);
    };
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

export const Header = () => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const pathname = usePathname() ?? "";
  const params = useParams();
  const t = useTranslations();

  const currentLocale = (params?.locale as string) || "en";
  const [clientLocale, setClientLocale] = useState(currentLocale);

  useEffect(() => {
    const urlLocale =
      typeof window !== "undefined" && window.location.pathname.startsWith("/tr") ? "tr" : "en";
    setClientLocale(urlLocale);
  }, [pathname]);

  function handleLanguageChange(locale: string) {
    const nextLocale = locale as Locale;
    startTransition(() => {
      router.replace(pathname || "/", { locale: nextLocale });
    });
  }

  const navClass = (selected: boolean, iconOnly = false) =>
    [
      styles.navBtn,
      iconOnly ? styles.navIconBtn : "",
      selected ? styles.navBtnSelected : "",
    ]
      .filter(Boolean)
      .join(" ");

  return (
    <>
      <div className={styles.fadeTop} aria-hidden="true" />
      <div className={styles.fadeBottom} aria-hidden="true" />

      {/* Mobile: floating bottom menu (pages, theme, language) */}
      <MobileNav />

      <header className={styles.position} data-border="rounded">
        {/* Desktop language switcher - left side */}
        <div className={styles.sideLeft}>
          {routing.locales.length > 1 && (
            <div className={styles.pill}>
              {routing.locales.map((locale) => (
                <button
                  key={locale}
                  type="button"
                  onClick={() => handleLanguageChange(locale)}
                  disabled={isPending}
                  aria-pressed={clientLocale === locale}
                  className={navClass(clientLocale === locale)}
                >
                  {locale.toUpperCase()}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className={styles.center} aria-label="Main navigation">
          <div className={`${styles.pill} ${styles.navBar}`}>
            {routes["/"] && (
              <Link
                href="/"
                className={navClass(pathname === "/", true)}
                aria-label={t("nav.home")}
                aria-current={pathname === "/" ? "page" : undefined}
              >
                <KIcon name="home" size={16} />
              </Link>
            )}
            <span className={styles.divider} aria-hidden="true" />
            {routes["/about"] && (
              <Link
                href="/about"
                className={navClass(pathname === "/about")}
                aria-current={pathname === "/about" ? "page" : undefined}
              >
                <KIcon name="user" size={16} />
                <span>{t("nav.about")}</span>
              </Link>
            )}
            {routes["/work"] && (
              <Link
                href="/work"
                className={navClass(pathname.startsWith("/work"))}
                aria-current={pathname.startsWith("/work") ? "page" : undefined}
              >
                <KIcon name="grid" size={16} />
                <span>{t("nav.work")}</span>
              </Link>
            )}
            {routes["/contact"] && (
              <Link
                href="/contact"
                className={navClass(pathname.startsWith("/contact"))}
                aria-current={pathname.startsWith("/contact") ? "page" : undefined}
              >
                <KIcon name="mail" size={16} />
                <span>{t("nav.contact")}</span>
              </Link>
            )}
            {display.themeSwitcher && (
              <>
                <span className={styles.divider} aria-hidden="true" />
                <ThemeToggle />
              </>
            )}
          </div>
        </nav>

        {/* Time display */}
        <div className={styles.sideRight}>
          {display.time && <TimeDisplay timeZone="Europe/Istanbul" />}
        </div>
      </header>
    </>
  );
};
