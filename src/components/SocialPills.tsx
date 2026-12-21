import { socials } from "~/content";
import { cssVars } from "~/lib/style";
import { icons } from "./icons";
import styles from "./SocialPills.module.css";

/** Pill entrance delays from the intro table, overlapping the headline settle. */
const PILL_DELAYS = [520, 580, 630];

export default function SocialPills() {
  return (
    <nav className={styles.socials} aria-label="Elsewhere">
      {socials.map((social, i) => {
        const Icon = icons[social.id];
        return (
          <a
            key={social.id}
            className={styles.pill}
            href={social.href}
            data-intro="up"
            data-wiggle=""
            style={cssVars({ "--d": `${PILL_DELAYS[i] ?? 0}ms` })}
          >
            <Icon className={styles.icon} />
            {social.label}
          </a>
        );
      })}
    </nav>
  );
}
