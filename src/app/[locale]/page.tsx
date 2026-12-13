import { Meta, Schema } from "@once-ui-system/core";
import { baseURL, renderContent } from "@/resources";
import { person } from "@/resources";
import { Link } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { KIcon } from "@/components/karma/Icons";
import { Socials } from "@/components/karma/Socials";
import { getProjectItems } from "@/components/karma/getProjectItems";
import styles from "@/components/karma/karma.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { home } = renderContent(t);

  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

type TimelineItem = { year: string; title: string; sub: string; now?: boolean };

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const { home, about } = renderContent(t);
  const timeline = t.raw("karma.home.timeline") as TimelineItem[];
  const projects = getProjectItems(locale, t);
  const recent = projects.slice(0, 3);

  return (
    <main className={styles.wrap}>
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <section className={styles.vhero}>
        <span className={styles.chip}>{t("karma.home.chip")}</span>
        <h1>{t("home.headline")}</h1>
        <p>
          {t("home.sublinePre")}
          <strong>{t("home.sublineStrong")}</strong>
          {t("home.sublinePost")}
        </p>
        <div className={styles.actions}>
          <Link href="/work" className={`${styles.btn} ${styles.btnPri}`}>
            {t("home.viewProjects")} <KIcon name="arrow" />
          </Link>
          <Link href="/contact" className={`${styles.btn} ${styles.btnSec}`}>
            {t("home.getInTouch")}
          </Link>
        </div>
        <Socials />
      </section>

      <section className={`${styles.card} ${styles.pathCard}`}>
        <div className={styles.pathHead}>
          <h2>{t("karma.home.timelineTitle")}</h2>
          <Link href="/about" className={styles.link}>
            {t("karma.home.fullStory")} <KIcon name="arrow" size={14} />
          </Link>
        </div>
        <ol className={styles.tl}>
          {timeline.map((item) => (
            <li key={`${item.year}-${item.title}`} className={item.now ? styles.now : undefined}>
              <span className={styles.dot} />
              <div className={styles.tlYear}>{item.year}</div>
              <p className={styles.tlTitle}>{item.title}</p>
              {item.sub && <p className={styles.tlSub}>{item.sub}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.recent}>
        <h2 className={styles.h2}>{t("karma.home.recentProjects")}</h2>
        <div>
          {recent.map((project) => (
            <Link key={project.slug} href={`/work/${project.slug}`} className={styles.row}>
              <span className={styles.rowDate}>{project.date}</span>
              <span className={styles.rowMain}>
                <span className={styles.rowTitle}>{project.title}</span>
                <span className={`${styles.muted} ${styles.small}`}>{project.event}</span>
              </span>
              <span className={styles.muted}>
                <KIcon name="arrow" />
              </span>
            </Link>
          ))}
        </div>
        <Link href="/work" className={styles.link} style={{ marginTop: 14 }}>
          {t("karma.home.allProjects", { count: projects.length })} <KIcon name="arrow" size={14} />
        </Link>
      </section>
    </main>
  );
}
