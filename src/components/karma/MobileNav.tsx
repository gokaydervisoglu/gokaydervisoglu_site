"use client";

import { useEffect, useRef, useState, useTransition, type PointerEvent } from "react";
import dynamic from "next/dynamic";
import { useTranslations, useLocale } from "next-intl";
import { Link, routing, usePathname, useRouter } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";
import { routes, display } from "@/resources";
import { setAppTheme } from "@/lib/theme";
import { useGlassAllowed } from "@/lib/ui/glass-prefs";
import { KIcon } from "./Icons";
import styles from "./MobileNav.module.scss";

const GlassLens = dynamic(
  () => import("@/components/liquid-glass/glass-lens").then((m) => m.GlassLens),
  { ssr: false },
);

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
  const [current, setCurrent] = useState("light");
  const [scrollHidden, setScrollHidden] = useState(false);
  const interactingRef = useRef(false);
  // Liquid Glass lens (same kit as WARD). Off without WebGL2 or when the phone asks for less
  // motion or transparency: then the CSS pill below slides as before.
  const glass = useGlassAllowed();

  useEffect(() => {
    setScrollHidden(false);
  }, [pathname]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(max-width: 768px)");
    let lastY = window.scrollY;
    let delta = 0;
    let stopTimer: number | undefined;
    let active = false;

    const clearTimer = () => {
      if (stopTimer !== undefined) {
        window.clearTimeout(stopTimer);
        stopTimer = undefined;
      }
    };

    const onScroll = () => {
      const y = window.scrollY;
      if (interactingRef.current) {
        lastY = y;
        return;
      }
      delta += Math.abs(y - lastY);
      lastY = y;
      if (delta > 6) {
        setScrollHidden(true);
      }
      clearTimer();
      stopTimer = window.setTimeout(() => {
        delta = 0;
        setScrollHidden(false);
      }, 260);
    };

    const syncListener = () => {
      if (mq.matches && !active) {
        lastY = window.scrollY;
        delta = 0;
        window.addEventListener("scroll", onScroll, { passive: true });
        active = true;
      } else if (!mq.matches && active) {
        window.removeEventListener("scroll", onScroll);
        clearTimer();
        delta = 0;
        setScrollHidden(false);
        active = false;
      }
    };

    syncListener();
    mq.addEventListener("change", syncListener);

    return () => {
      mq.removeEventListener("change", syncListener);
      if (active) window.removeEventListener("scroll", onScroll);
      clearTimer();
    };
  }, []);

  const pointerEndCleanupRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    return () => {
      pointerEndCleanupRef.current?.();
      pointerEndCleanupRef.current = null;
    };
  }, []);

  const onNavPointerDownCapture = () => {
    interactingRef.current = true;
    pointerEndCleanupRef.current?.();
    const finish = () => {
      interactingRef.current = false;
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
      pointerEndCleanupRef.current = null;
    };
    window.addEventListener("pointerup", finish, { once: true });
    window.addEventListener("pointercancel", finish, { once: true });
    pointerEndCleanupRef.current = () => {
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
    };
  };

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

  const visible = items.filter((item) => routes[item.path as keyof typeof routes]);
  const routeIndex = visible.findIndex((item) => isActive(item.path));
  // The highlight moves at once on tap or drag, before the new page has loaded.
  const [selected, setSelected] = useState(routeIndex);
  useEffect(() => setSelected(routeIndex), [routeIndex]);

  const tabsRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ startX: 0, active: false, moved: false });

  const indexAt = (clientX: number) => {
    const box = tabsRef.current?.getBoundingClientRect();
    if (!box) return -1;
    const slot = box.width / visible.length;
    return Math.min(visible.length - 1, Math.max(0, Math.floor((clientX - box.left) / slot)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    // With the lens on, press, hold and drag are the lens's own.
    if (glass) return;
    drag.current = { startX: event.clientX, active: true, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;
    if (!state.moved && Math.abs(event.clientX - state.startX) > 8) {
      state.moved = true;
      tabsRef.current?.setPointerCapture(event.pointerId);
    }
    if (state.moved) setSelected(indexAt(event.clientX));
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    state.active = false;
    if (!state.moved) return;
    const index = indexAt(event.clientX);
    if (index >= 0 && index !== routeIndex) router.push(visible[index].path);
    else setSelected(routeIndex);
  };

  const switchLanguage = () => {
    const index = routing.locales.indexOf(locale as Locale);
    const next = routing.locales[(index + 1) % routing.locales.length];
    startTransition(() => {
      router.replace(pathname || "/", { locale: next });
    });
  };

  return (
    <nav
      className={scrollHidden ? `${styles.mnav} ${styles.mnavHidden}` : styles.mnav}
      data-scroll-hidden={scrollHidden ? "true" : undefined}
      aria-label={t("karma.nav.mobileMenu")}
      onPointerDownCapture={onNavPointerDownCapture}
    >
      <div
        ref={tabsRef}
        className={glass ? `${styles.tabs} ${styles.glassTabs}` : styles.tabs}
        data-glass-host={glass ? "" : undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current.active = false;
          setSelected(routeIndex);
        }}
        onClickCapture={(event) => {
          // A drag ends on its own navigation, so the click that follows it is ignored.
          if (drag.current.moved) {
            event.preventDefault();
            drag.current.moved = false;
          }
        }}
      >
        {glass ? (
          <GlassLens value={selected < 0 ? null : selected} orientation="horizontal" />
        ) : (
          <span
            className={styles.pill}
            aria-hidden="true"
            style={{
              transform: `translateX(calc(${Math.max(selected, 0)} * (54px + 2px)))`,
              opacity: selected < 0 ? 0 : 1,
            }}
          />
        )}
        {visible.map((item, index) => (
          <Link
            key={item.path}
            href={item.path}
            className={index === selected ? styles.on : undefined}
            aria-current={isActive(item.path) ? "page" : undefined}
            onClick={() => setSelected(index)}
            draggable={false}
            data-glass-option={glass ? "" : undefined}
          >
            {/* The lens takes its colour and shape from this flat highlight, and hides it while it moves. */}
            {glass && index === selected && (
              <span className={styles.hl} aria-hidden="true" data-glass-highlight="" />
            )}
            <span className={styles.label}>
              <KIcon name={item.icon} size={18} />
              <span>{t(`nav.${item.key}`)}</span>
            </span>
          </Link>
        ))}
      </div>
      <span className={styles.sep} />
      {display.themeSwitcher && (
        <button
          type="button"
          aria-label={t("karma.nav.toggleTheme")}
          onClick={() => setAppTheme(current === "dark" ? "light" : "dark")}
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
