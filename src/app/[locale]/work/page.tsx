import { generatePageMetadata, JsonLdSchema } from "@/lib/seo";
import { baseURL, renderContent } from "@/resources";
import { person } from "@/resources";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjectItems } from "@/components/karma/getProjectItems";
import { ProjectGrid } from "@/components/karma/ProjectGrid";
import styles from "@/components/karma/karma.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { work } = renderContent(t);

  return generatePageMetadata({
    title: work.title,
    description: work.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(work.title)}`,
    path: work.path,
  });
}

export default async function Work({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const { work, about } = renderContent(t);
  const projects = getProjectItems(locale, t);

  return (
    <main className={styles.wrap}>
      <JsonLdSchema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={`/api/og/generate?title=${encodeURIComponent(work.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <ProjectGrid
        projects={projects}
        filterLabel={t("karma.work.filterLabel")}
        labels={{
          all: t("karma.work.filters.all"),
          personal: t("karma.work.filters.personal"),
          commercial: t("karma.work.filters.commercial"),
          ai: t("karma.work.filters.ai"),
        }}
      >
        <div className={styles.workTitle}>
          <h1>{t("karma.work.heading")}</h1>
          <p className={styles.muted} style={{ fontSize: 16 }}>
            {t("karma.work.subtitle")}
          </p>
        </div>
      </ProjectGrid>
    </main>
  );
}
