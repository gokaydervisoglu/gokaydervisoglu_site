import { Fragment } from "react";
import Image from "next/image";
import { generatePageMetadata, JsonLdSchema } from "@/lib/seo";
import { baseURL, renderContent } from "@/resources";
import { person } from "@/resources";
import { Link } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { KIcon } from "@/components/karma/Icons";
import { Socials } from "@/components/karma/Socials";
import { SectionNav } from "@/components/karma/SectionNav";
import { SectionNavStuck } from "@/components/karma/SectionNavStuck";
import styles from "@/components/karma/karma.module.scss";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const { about } = renderContent(t);

  return generatePageMetadata({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

export default async function About({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const { about } = renderContent(t);
  const languages = t.raw("karma.about.languages") as string[];
  const eyebrow = t("karma.about.eyebrow");

  const sections = [
    { id: "experience", label: t("karma.about.nav.experience") },
    { id: "achievements", label: t("karma.about.nav.achievements") },
    { id: "education", label: t("karma.about.nav.education") },
    { id: "skills", label: t("karma.about.nav.skills") },
  ];

  const eduLabel = (key: "school" | "degree" | "years" | "gpa") =>
    t(`karma.about.eduLabels.${key}`);

  return (
    <main className={styles.wrap}>
      <JsonLdSchema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <section className={styles.ahero}>
        <div className={styles.atxt}>
          <p className={`${styles.eyebrow} ${styles.onlySm} ${styles.eyebrowSm}`}>{eyebrow}</p>
          <div className={styles.idrow}>
            <Image
              className={styles.av}
              src={person.avatar}
              alt={person.name}
              width={136}
              height={136}
              sizes="68px"
              priority
            />
            <div className={styles.idcol}>
              <p className={`${styles.eyebrow} ${styles.hideSm}`}>{eyebrow}</p>
              <h1 className={styles.aname}>{person.name}</h1>
            </div>
          </div>
          <p className={styles.lead}>{t("about.intro.description")}</p>
          <div className={styles.pinfo}>
            <span className={styles.pinfoItem}>
              <KIcon name="pin" size={14} />
              {t("contact.locationValue")}
            </span>
            {languages.map((language) => (
              <Fragment key={language}>
                <span className={styles.pinfoDot} aria-hidden="true">
                  ·
                </span>
                <span className={styles.pinfoItem}>{language}</span>
              </Fragment>
            ))}
            <span className={styles.pinfoDot} aria-hidden="true">
              ·
            </span>
            <Socials className={styles.pinfoLinks} />
          </div>
        </div>
        <aside className={`${styles.pcard} ${styles.hideSm}`}>
          <Image
            className={styles.ph}
            src={person.avatar}
            alt={person.name}
            width={560}
            height={700}
            sizes="(max-width: 760px) 0px, 280px"
            priority
          />
        </aside>
      </section>

      <div className={styles.abody}>
        <SectionNav sections={sections} label={t("karma.about.sections")} />
        <SectionNavStuck />
        <div>
          <section className={styles.asec} id="experience">
            <h2 className={styles.h2}>{about.work.title}</h2>
            <div style={{ marginTop: -16 }}>
              {about.work.experiences.map((experience) => (
                <div key={experience.company} className={styles.xp}>
                  <div className={styles.when}>
                    {experience.timeframe.split(" · ").map((part) => (
                      <span key={part}>{part}</span>
                    ))}
                    <span>{experience.location}</span>
                  </div>
                  <div>
                    <p className={styles.company}>{experience.company}</p>
                    <p className={styles.muted} style={{ fontSize: 14 }}>
                      {experience.role}
                    </p>
                    <ul>
                      {experience.achievements.map((achievement, index) => (
                        <li key={`${experience.company}-${index}`}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {about.achievements && (
            <section className={styles.asec} id="achievements">
              <h2 className={styles.h2}>{about.achievements.title}</h2>
              <div className={styles.rows}>
                {about.achievements.items.map((item) => {
                  const inner = (
                    <>
                      <span className={styles.tlYear}>{item.year}</span>
                      <span>
                        <b>{item.title}</b>
                        <span className={styles.muted}> · {item.description}</span>
                      </span>
                    </>
                  );
                  return item.link ? (
                    <Link
                      key={item.title}
                      href={item.link}
                      className={styles.arow}
                      prefetch={false}
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div key={item.title} className={styles.arow}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className={styles.eduSkills}>
            <section className={styles.asec} id="education">
              <h2 className={styles.h2}>{about.studies.title}</h2>
              {about.studies.institutions.map((institution) => (
                <div key={institution.name} className={styles.rows}>
                  <div className={styles.drow}>
                    <span className={styles.dkey}>{eduLabel("school")}</span>
                    <b>{institution.name}</b>
                  </div>
                  <div className={styles.drow}>
                    <span className={styles.dkey}>{eduLabel("degree")}</span>
                    <span>{t("karma.about.degree")}</span>
                  </div>
                  <div className={styles.drow}>
                    <span className={styles.dkey}>{eduLabel("years")}</span>
                    <span>{t("karma.about.years")}</span>
                  </div>
                  <div className={styles.drow}>
                    <span className={styles.dkey}>{eduLabel("gpa")}</span>
                    <span>
                      <b>{t("karma.about.gpa")}</b>
                      <span className={styles.muted}> /4.00</span>
                    </span>
                  </div>
                </div>
              ))}
            </section>

            <section className={styles.asec} id="skills">
              <h2 className={styles.h2}>{about.technical.title}</h2>
              <div className={styles.rows}>
                {about.technical.skills.map((skill) => (
                  <div key={skill.title} className={styles.drow}>
                    <span className={styles.dkeyStrong}>{skill.title}</span>
                    <div className={styles.chips}>
                      {skill.tags?.map((tag) => (
                        <span key={tag.name} className={styles.chip}>
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
