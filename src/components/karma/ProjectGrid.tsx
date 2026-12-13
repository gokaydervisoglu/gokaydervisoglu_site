"use client";

import { useState, type ReactNode } from "react";
import type { ProjectItem } from "./getProjectItems";
import { ProjectCard } from "./ProjectCard";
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
  const count = (f: Filter) =>
    f === "all" ? projects.length : projects.filter((p) => p.category === f).length;
  const filters = (["all", "ai", "uav", "personal"] as Filter[]).filter((f) => count(f) > 0);

  return (
    <>
      <section className={styles.workHead}>
        {children}
        <div className={styles.filters} role="group" aria-label={filterLabel}>
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {labels[f]}
              <span>{count(f)}</span>
            </button>
          ))}
        </div>
      </section>
      <div className={styles.pgrid}>
        {projects
          .filter((p) => filter === "all" || p.category === filter)
          .map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
      </div>
    </>
  );
}
