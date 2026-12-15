"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectItem } from "./getProjectItems";
import { ProjectCard } from "./ProjectCard";
import { GlassLens } from "@/components/liquid-glass/glass-lens";
import { DESKTOP_QUERY, useGlassAllowed, useMediaQuery } from "@/lib/ui/glass-prefs";
import { GLASS_SPOTS } from "@/lib/ui/glass-spots";
import styles from "./karma.module.scss";

type Filter = "all" | "personal" | "ai" | "uav";

export function ProjectGrid({
  projects,
  labels,
  filterLabel,
  children,
}: {
  projects: ProjectItem[];
  labels: Record<Filter, string>;
  filterLabel: string;
  children?: ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  // Liquid Glass lens along the filter buttons, desktop only: on a phone the row scrolls
  // sideways and would cut the lens off. Switch: projectFilters in lib/ui/glass-spots.ts.
  const glassAllowed = useGlassAllowed();
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const glass = GLASS_SPOTS.projectFilters && glassAllowed && desktop;
  // Where the pressed button sat on screen before the list changed. Changing the list
  // must not move the page: the browser's scroll anchoring can pick a project row that
  // stays in the new list and scroll to follow it, which throws the page down on a phone.
  const pressed = useRef<{ el: HTMLElement; top: number } | null>(null);

  useLayoutEffect(() => {
    const was = pressed.current;
    pressed.current = null;
    if (!was || !was.el.isConnected) return;
    const drift = was.el.getBoundingClientRect().top - was.top;
    if (Math.abs(drift) > 0.5) {
      window.scrollTo({ top: window.scrollY + drift, behavior: "instant" });
    }
  }, [filter]);

  const choose = (f: Filter, el: HTMLElement) => {
    if (f === filter) return;
    pressed.current = { el, top: el.getBoundingClientRect().top };
    setFilter(f);
  };
  const count = (f: Filter) =>
    f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
  const filters = (["all", "ai", "uav", "personal"] as Filter[]).filter((f) => count(f) > 0);

  return (
    <>
      <section className={styles.workHead}>
        {children}
        {glass ? (
          <div
            className={`${styles.filters} ${styles.glassFilters}`}
            role="group"
            aria-label={filterLabel}
            data-glass-host=""
          >
            <GlassLens value={filter} orientation="horizontal" />
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                data-glass-option=""
                onClick={(e) => choose(f, e.currentTarget)}
              >
                {/* The lens takes its colour and shape from this flat highlight. */}
                {filter === f && (
                  <span className={styles.glassHl} aria-hidden="true" data-glass-highlight="" />
                )}
                <b className={styles.glassLabel}>
                  {labels[f]}
                  <span>{count(f)}</span>
                </b>
              </button>
            ))}
          </div>
        ) : (
          <div className={styles.filters} role="group" aria-label={filterLabel}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={(e) => choose(f, e.currentTarget)}
              >
                {labels[f]}
                <span>{count(f)}</span>
              </button>
            ))}
          </div>
        )}
      </section>
      <div className={styles.plist}>
        {projects
          .filter((p) => filter === "all" || p.category === filter)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
    </>
  );
}
