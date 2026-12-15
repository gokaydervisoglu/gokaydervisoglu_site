"use client";

import { Fragment, useEffect, useState, type MouseEvent } from "react";
import { Line, ToggleButton } from "@once-ui-system/core";
import { routes } from "@/resources";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import styles from "../Header.module.scss";

// The desktop top menu and EN/TR switcher with the Liquid Glass lens (same kit as WARD and the
// mobile menu). Header.tsx shows these only when GLASS_SPOTS says so and the browser can draw
// the lens; otherwise it keeps its own plain ToggleButtons. The buttons here are the same
// ToggleButtons: the lens sits behind them and takes its colour from the flat highlight.

const pages = [
  { path: "/", icon: "home", key: null },
  { path: "/about", icon: "person", key: "about" },
  { path: "/work", icon: "grid", key: "work" },
  { path: "/blog", icon: "book", key: "blog" },
  { path: "/gallery", icon: "gallery", key: "gallery" },
  { path: "/contact", icon: "email", key: "contact" },
] as const;

/** The lens drags an option and then clicks it; the option is a wrapper around the real button,
 *  so a click aimed at the wrapper itself is passed on to it. */
function forwardClick(event: MouseEvent<HTMLElement>) {
  if (event.target !== event.currentTarget) return;
  event.currentTarget.querySelector<HTMLElement>("a, button")?.click();
}

export function GlassPageNav({
  pathname,
  localePath,
  label,
}: {
  pathname: string;
  localePath: (path: string) => string;
  label: (key: string) => string;
}) {
  const visible = pages.filter((page) => routes[page.path as keyof typeof routes]);
  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));
  const routeIndex = visible.findIndex((page) => isActive(page.path));
  // The highlight moves at once on a click, before the new page has loaded.
  const [selected, setSelected] = useState(routeIndex);
  useEffect(() => setSelected(routeIndex), [routeIndex]);

  return (
    <div className={styles.glassHost} data-glass-host="" suppressHydrationWarning>
      <GlassLens value={selected < 0 ? null : selected} orientation="horizontal" />
      {visible.map((page, index) => (
        <Fragment key={page.path}>
          {index === 1 && <Line background="neutral-alpha-medium" vert maxHeight="24" />}
          <span className={styles.glassOpt} data-glass-option="" onClick={forwardClick}>
            {index === selected && (
              <span className={styles.glassHl} aria-hidden="true" data-glass-highlight="" />
            )}
            <ToggleButton
              prefixIcon={page.icon}
              href={localePath(page.path)}
              label={page.key ? label(page.key) : undefined}
              aria-current={isActive(page.path) ? "page" : undefined}
              onClick={() => setSelected(index)}
            />
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export function GlassLanguageSwitch({
  locales,
  current,
  pending,
  onChange,
}: {
  locales: readonly string[];
  current: string;
  pending: boolean;
  onChange: (locale: string) => void;
}) {
  const [selected, setSelected] = useState(locales.indexOf(current));
  useEffect(() => setSelected(locales.indexOf(current)), [locales, current]);

  return (
    <div className={styles.glassHost} data-glass-host="">
      <GlassLens value={selected < 0 ? null : selected} orientation="horizontal" />
      {locales.map((locale, index) => (
        <span key={locale} className={styles.glassOpt} data-glass-option="" onClick={forwardClick}>
          {index === selected && (
            <span className={styles.glassHl} aria-hidden="true" data-glass-highlight="" />
          )}
          <ToggleButton
            aria-pressed={locale === current}
            onClick={() => {
              if (locale === current) return;
              setSelected(index);
              onChange(locale);
            }}
            className={pending ? "pointer-events-none opacity-60" : ""}
          >
            {locale.toUpperCase()}
          </ToggleButton>
        </span>
      ))}
    </div>
  );
}
