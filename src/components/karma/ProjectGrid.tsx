"use client";

import { useState, type ReactNode } from "react";
import { Link } from "@/i18n/routing";
import type { ProjectItem } from "./getProjectItems";
import styles from "./karma.module.scss";

type Filter = "all" | "ai" | "uav";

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
  const filters = (["all", "ai", "uav"] as Filter[]).filter((f) => count(f) > 0);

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
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`${styles.card} ${styles.pc}`}
            >
              <div className={styles.badge}>
                <span className={styles.met}>{project.metric}</span>
                <span className={styles.metl}>{project.metricLabel}</span>
              </div>
              <div className={styles.pbody}>
                <p className={styles.pmeta}>
                  {project.event ? `${project.event} · ` : ""}
                  {project.date}
                </p>
                <h2>{project.title}</h2>
                <p className={styles.pdesc}>{project.description}</p>
                <div className={styles.ptags}>
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
      </div>
    </>
  );
}
