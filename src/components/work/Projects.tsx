import { getPosts } from "@/utils/utils";
import { ProjectsFilter } from "./ProjectsFilter";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
  locale?: string;
  showFilter?: boolean;
}

export function Projects({ range, exclude, locale = "en", showFilter = false }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "[locale]", "work", "projects", locale]);

  if (allProjects.length === 0 && locale !== "en") {
    allProjects = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
  }

  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  const sortedProjects = allProjects.sort((a, b) => {
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <ProjectsFilter
      showFilter={showFilter}
      projects={displayedProjects.map((post) => ({
        slug: post.slug,
        title: post.metadata.title,
        summary: post.metadata.summary,
        tags: post.metadata.tags || [],
        publishedAt: post.metadata.publishedAt,
        categories: post.metadata.categories || [],
      }))}
    />
  );
}
