import { person } from "@/resources";
import { currentYear } from "@/utils/currentYear";
import { CurrentYear } from "./CurrentYear";
import { Socials } from "./karma/Socials";
import styles from "./Footer.module.scss";

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p className={styles.copy}>
          <span className={styles.year}>
            © <CurrentYear rendered={currentYear()} /> /
          </span>
          <span className={styles.name}>{person.name}</span>
        </p>
        <Socials className={styles.socials} />
      </div>
      <div className={styles.mobileSpacer} aria-hidden="true" />
    </footer>
  );
};
