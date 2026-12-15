/* eslint-disable @next/next/no-img-element */
import { Fragment } from "react";
import { Meta, Schema } from "@once-ui-system/core";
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

  return Meta.generate({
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

  const achievementIcons = ["cup", "flask", "cup", "present"];

  return (
    <main className={styles.wrap}>
      <Schema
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
            <img className={styles.av} src={person.avatar} alt={person.name} />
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
          <img className={styles.ph} src={person.avatar} alt={person.name} />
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
              <div className={styles.ach}>
                {about.achievements.items.map((item, index) => {
                  const inner = (
                    <>
                      <span className={styles.tile}>
                        <KIcon name={achievementIcons[index] ?? "cup"} size={18} />
                      </span>
                      <div>
                        <span className={styles.tlYear}>{item.year}</span>
                        <p>
                          {item.title} – {item.description}
                        </p>
                      </div>
                    </>
                  );
                  return item.link ? (
                    <Link
                      key={item.title}
                      href={item.link}
                      className={`${styles.card} ${styles.achItem}`}
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div key={item.title} className={`${styles.card} ${styles.achItem}`}>
                      {inner}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section className={styles.asec} id="education">
            <h2 className={styles.h2}>{about.studies.title}</h2>
            {about.studies.institutions.map((institution) => (
              <div key={institution.name} className={`${styles.card} ${styles.edu}`}>
                <span className={styles.tile}>
                  <KIcon name="cap" size={18} />
                </span>
                <div className={styles.eduMain}>
                  <p style={{ fontWeight: 700 }}>{institution.name}</p>
                  <p className={styles.muted} style={{ fontSize: 14 }}>
                    {t("karma.about.degree")}
                  </p>
                </div>
                <div className={styles.gpa}>
                  <p>
                    <b>{t("karma.about.gpa")}</b>
                    <span className={styles.muted} style={{ fontSize: 14 }}>
                      /4.00
                    </span>
                  </p>
                  <p className={`${styles.tlYear} ${styles.muted}`}>{t("karma.about.years")}</p>
                </div>
              </div>
            ))}
          </section>

          <section className={styles.asec} id="skills">
            <h2 className={styles.h2}>{about.technical.title}</h2>
            <div className={styles.skills}>
              {about.technical.skills.map((skill) => (
                <div key={skill.title} className={`${styles.card} ${styles.skill}`}>
                  <p>{skill.title}</p>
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
    </main>
  );
}
