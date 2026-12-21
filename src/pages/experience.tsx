import Headline from "~/components/Headline";
import Label from "~/components/Label";
import LiveDot from "~/components/LiveDot";
import PageHead from "~/components/PageHead";
import { experiencePage, formatTenure, roles } from "~/content";
import styles from "~/styles/pages/experience.module.css";

export default function Experience() {
  return (
    <>
      <PageHead
        title={experiencePage.title}
        description={experiencePage.description}
      />
      <Label className={styles.kicker} data-intro="fade">
        {experiencePage.label}
      </Label>
      <Headline lines={experiencePage.headline} />
      <ol
        className={styles.card}
        aria-label={experiencePage.listLabel}
        data-intro="card"
      >
        {roles.map((role) => (
          <li key={role.company} className={styles.role}>
            <span className={styles.mark}>
              {role.end === "present" ? (
                <LiveDot />
              ) : (
                <span className={styles.ring} aria-hidden="true" />
              )}
            </span>
            <p className={styles.company}>{role.company}</p>
            <p className={styles.title}>{role.title}</p>
            <p className={styles.tenure}>
              {formatTenure(role.start, role.end)}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
