import { person } from "@/resources";
import { Socials } from "./karma/Socials";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          <span className={styles.year}>© {currentYear} /</span>
          <span className={styles.name}>{person.name}</span>
        </p>
        <Socials className={styles.socials} />
      </div>
      <div className={styles.mobileSpacer} aria-hidden="true" />
    </footer>
  );
};
