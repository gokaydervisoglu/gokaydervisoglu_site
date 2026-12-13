import { getTranslations } from "next-intl/server";
import { getProjectItems } from "./getProjectItems";
import { ProjectCard } from "./ProjectCard";
import styles from "./karma.module.scss";

// "Related projects" at the end of a project page, in the same joined cards as the Projects page.
export async function RelatedProjects({
  locale,
  exclude,
  count = 2,
}: {
  locale: string;
  exclude: string;
  count?: number;
}) {
  const t = await getTranslations({ locale });
  const all = getProjectItems(locale, t);
  const current = all.find((p) => p.slug === exclude);
  const others = all.filter((p) => p.slug !== exclude);
  // Projects in the same category come first, then the newest of the rest.
  const sameCategory = others.filter((p) => current && p.category === current.category);
  const rest = others.filter((p) => !sameCategory.includes(p));
  const picks = [...sameCategory, ...rest].slice(0, count);
  if (picks.length === 0) return null;

  return (
    <div className={`${styles.pgrid} ${styles.related}`}>
      {picks.map((project) => (
        <ProjectCard key={project.slug} project={project} headingLevel="h3" />
      ))}
    </div>
  );
}
