"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectItem } from "./getProjectItems";
import { ProjectCard } from "./ProjectCard";
import styles from "./karma.module.scss";

type Filter = "all" | "ai" | "personal" | "commercial";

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
  const [hasFiltered, setHasFiltered] = useState(false);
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
    setHasFiltered(true);
    setFilter(f);
  };
  const count = (f: Filter) =>
    f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
  const filters = (["all", "ai", "personal", "commercial"] as Filter[]).filter((f) => count(f) > 0);

  return (
    <>
      <section className={styles.workHead}>
        {children}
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
      </section>
      <div
        key={filter}
        className={hasFiltered ? `${styles.plist} ${styles.plistFilterEnter}` : styles.plist}
      >
        {projects
          .filter((p) => filter === "all" || p.category === filter)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
    </>
  );
}
