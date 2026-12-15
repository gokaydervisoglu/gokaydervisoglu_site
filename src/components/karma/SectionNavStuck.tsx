"use client";

import { useEffect } from "react";
import styles from "./karma.module.scss";

/**
 * Marks the About page's section tabs with data-stuck while they stick to the top of the
 * screen, so the phone styles can widen the bar to the screen edges only then.
 * Kept apart from SectionNav so it can be removed on its own.
 */
export function SectionNavStuck() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(`.${styles.snav}`);
    if (!nav) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const top = Number.parseFloat(getComputedStyle(nav).top) || 0;
      const stuck = window.scrollY > 0 && nav.getBoundingClientRect().top <= top + 0.5;
      if (stuck) nav.setAttribute("data-stuck", "");
      else nav.removeAttribute("data-stuck");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      nav.removeAttribute("data-stuck");
    };
  }, []);

  return null;
}
