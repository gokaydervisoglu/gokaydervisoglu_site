import { Link } from "@/i18n/routing";
import { KIcon } from "./Icons";
import styles from "./BackButton.module.scss";

/** Back button at the top left of a project page, in the same frosted glass as the mobile menu. */
export function BackButton({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className={styles.back}>
      <KIcon name="back" size={16} />
      <span>{label}</span>
    </Link>
  );
}
