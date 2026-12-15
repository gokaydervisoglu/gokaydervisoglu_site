"use client";

import { useEffect, useRef, useState } from "react";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import { DESKTOP_QUERY, useGlassAllowed, useMediaQuery } from "@/lib/ui/glass-prefs";
import { GLASS_SPOTS } from "@/lib/ui/glass-spots";
import styles from "./karma.module.scss";

type Section = { id: string; label: string };

export function SectionNav({ sections, label }: { sections: Section[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  // Liquid Glass lens on the active section: a vertical one on the desktop side list, a
  // horizontal one on the phone's sticky tabs. Switches: aboutToc, aboutMobileTabs in
  // lib/ui/glass-spots.ts.
  const glassAllowed = useGlassAllowed();
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const glass =
    glassAllowed && (desktop ? GLASS_SPOTS.aboutToc : GLASS_SPOTS.aboutMobileTabs);
  // After a click the page scrolls smoothly past the sections in between; the lens goes
  // straight to the one clicked instead of stopping at each of them.
  const holdUntil = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < holdUntil.current) return;
      let current = sections[0]?.id;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= 140) current = section.id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1]?.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  const links = sections.map((section) => (
    <a
      key={section.id}
      href={`#${section.id}`}
      className={active === section.id ? styles.active : undefined}
      aria-current={active === section.id ? "true" : undefined}
      data-glass-option={glass ? "" : undefined}
      onClick={(e) => {
        e.preventDefault();
        if (glass) holdUntil.current = Date.now() + 900;
        document
          .getElementById(section.id)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        setActive(section.id);
      }}
    >
      {glass && active === section.id && (
        <span className={styles.snavHl} aria-hidden="true" data-glass-highlight="" />
      )}
      {glass ? <span className={styles.snavLabel}>{section.label}</span> : section.label}
    </a>
  ));

  if (!glass) {
    return (
      <nav className={styles.snav} aria-label={label}>
        {links}
      </nav>
    );
  }

  return (
    <nav className={`${styles.snav} ${styles.glassSnav}`} aria-label={label}>
      {/* The lens lives in a box that scrolls with the tabs, so it stays on its tab. */}
      <div className={styles.snavHost} data-glass-host="">
        <GlassLens
          value={sections.findIndex((section) => section.id === active)}
          orientation={desktop ? "vertical" : "horizontal"}
        />
        {links}
      </div>
    </nav>
  );
}
