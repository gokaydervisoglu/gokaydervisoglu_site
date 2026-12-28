import { Link } from "@/i18n/routing";
import type { ProjectItem } from "./getProjectItems";
import { KIcon } from "./Icons";
import styles from "./karma.module.scss";

// One project as a row of a plain list: the defining number on the left, then the title and a short description.
export function ProjectCard({
  project,
  headingLevel = "h2",
}: {
  project: ProjectItem;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/work/${project.slug}`} className={styles.pr} prefetch={false}>
      <span className={styles.prm}>
        <b>{project.metric}</b>
        <span>{project.metricLabel}</span>
      </span>
      <span className={styles.prtx}>
        <span className={styles.pmeta}>
          {project.event ? `${project.event} · ` : ""}
          {project.date}
        </span>
        <Heading className={styles.ptitle}>{project.title}</Heading>
        <span className={styles.pdesc}>{project.description}</span>
      </span>
      <span className={styles.prar} aria-hidden="true">
        <KIcon name="arrow" size={18} />
      </span>
    </Link>
  );
}
