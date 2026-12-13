import { social } from "@/resources";
import { KIcon } from "./Icons";
import styles from "./karma.module.scss";

const iconFor: Record<string, string> = { github: "github", linkedin: "linkedin", email: "mail" };

export function Socials({ className }: { className?: string }) {
  return (
    <div className={`${styles.socials} ${className ?? ""}`}>
      {social.map(
        (item) =>
          item.link && (
            <a
              key={item.name}
              className={styles.ico}
              href={item.link}
              aria-label={item.name}
              target={item.link.startsWith("http") ? "_blank" : undefined}
              rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <KIcon name={iconFor[item.icon] ?? "arrow"} size={18} />
            </a>
          ),
      )}
    </div>
  );
}
