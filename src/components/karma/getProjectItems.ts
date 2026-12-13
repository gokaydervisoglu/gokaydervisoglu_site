import { getPosts } from "@/utils/utils";
import { projectCategories, type ProjectCategory } from "@/resources/projectMeta";

export type ProjectItem = {
  slug: string;
  category: ProjectCategory;
  title: string;
  event: string;
  date: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
};

type T = {
  (key: string): string;
  has: (key: string) => boolean;
};

export function getProjectItems(locale: string, t: T): ProjectItem[] {
  let posts = getPosts(["src", "app", "[locale]", "work", "projects", locale]);
  if (posts.length === 0 && locale !== "en") {
    posts = getPosts(["src", "app", "[locale]", "work", "projects", "en"]);
  }

  const dateLocale = locale === "tr" ? "tr-TR" : "en-US";

  return posts
    .sort(
      (a, b) =>
        new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime(),
    )
    .map((post) => {
      const key = `karma.work.projects.${post.slug}`;
      const has = t.has(`${key}.title`);
      return {
        slug: post.slug,
        category: projectCategories[post.slug] ?? "ai",
        title: has ? t(`${key}.title`) : post.metadata.title,
        event: has ? t(`${key}.event`) : "",
        date: new Date(post.metadata.publishedAt).toLocaleDateString(dateLocale, {
          year: "numeric",
          month: "short",
        }),
        metric: has ? t(`${key}.metric`) : "",
        metricLabel: has ? t(`${key}.metricLabel`) : "",
        description: has ? t(`${key}.desc`) : post.metadata.summary,
        tags: (post.metadata.tags ?? []).slice(0, 3),
      };
    });
}
