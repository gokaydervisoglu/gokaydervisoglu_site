import { Link } from "@/i18n/routing";
import type { ProjectItem } from "./getProjectItems";
import styles from "./karma.module.scss";

export function ProjectCard({
  project,
  headingLevel = "h2",
}: {
  project: ProjectItem;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/work/${project.slug}`} className={`${styles.card} ${styles.pc}`}>
      <div className={styles.badge}>
        <span className={styles.met}>{project.metric}</span>
        <span className={styles.metl}>{project.metricLabel}</span>
      </div>
      <div className={styles.pbody}>
        <p className={styles.pmeta}>
          {project.event ? `${project.event} · ` : ""}
          {project.date}
        </p>
        <Heading className={styles.ptitle}>{project.title}</Heading>
        <p className={styles.pdesc}>{project.description}</p>
        <div className={styles.ptags}>
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
