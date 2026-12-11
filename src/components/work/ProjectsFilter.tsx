"use client";

import { useState } from "react";
import { Row, ToggleButton } from "@once-ui-system/core";
import { useTranslations } from "next-intl";
import { ProjectCard } from "@/components";
import styles from "./Projects.module.scss";

export const PROJECT_CATEGORIES = ["software", "ai", "embedded"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export interface ProjectListItem {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  publishedAt: string;
  categories: string[];
}

interface ProjectsFilterProps {
  projects: ProjectListItem[];
  showFilter?: boolean;
}

export function ProjectsFilter({ projects, showFilter = false }: ProjectsFilterProps) {
  const t = useTranslations("work.filter");
  const [active, setActive] = useState<ProjectCategory | "all">("all");

  // Only offer categories that at least one project uses, so new categories
  // show up automatically when a project is tagged with them.
  const available = PROJECT_CATEGORIES.filter((category) =>
    projects.some((project) => project.categories.includes(category)),
  );

  const visible =
    active === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(active));

  return (
    <>
      {showFilter && available.length > 1 && (
        <Row horizontal="center" fillWidth paddingX="l" marginBottom="l">
          <Row
            wrap
            gap="4"
            padding="4"
            radius="m-4"
            border="neutral-alpha-weak"
            background="page"
            horizontal="center"
          >
            <ToggleButton selected={active === "all"} onClick={() => setActive("all")}>
              {t("all")}
            </ToggleButton>
            {available.map((category) => (
              <ToggleButton
                key={category}
                selected={active === category}
                onClick={() => setActive(category)}
              >
                {t(category)}
              </ToggleButton>
            ))}
          </Row>
        </Row>
      )}
      <div className={styles.grid}>
        {visible.map((project) => (
          <ProjectCard
            key={project.slug}
            href={`/work/${project.slug}`}
            title={project.title}
            description={project.summary}
            tags={project.tags}
            date={project.publishedAt}
          />
        ))}
      </div>
    </>
  );
}
