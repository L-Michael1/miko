import type { Skill } from "~/content";
import { cssVars } from "~/lib/style";
import styles from "./SkillDiagram.module.css";

type Props = { id: string; title: string; skills: readonly Skill[] };

/** One skill group: tiles on top, dashed connectors fanning into a card. */
export default function SkillDiagram({ id, title, skills }: Props) {
  const n = skills.length;
  const titleId = `${id}-title`;

  return (
    <section
      className={styles.group}
      aria-labelledby={titleId}
      style={cssVars({ "--n": String(n) })}
    >
      <ul className={styles.tiles}>
        {skills.map(({ name, short, icon: Glyph }) => (
          <li key={name} className={styles.cell}>
            <span
              className={styles.tile}
              role="img"
              aria-label={name}
              title={name}
            >
              <Glyph className={styles.glyph} aria-hidden="true" />
            </span>
            <span className={styles.short} aria-hidden="true">
              {short}
            </span>
          </li>
        ))}
      </ul>
      <svg
        className={styles.connectors}
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {skills.map(({ name }, i) => {
          const x = (((i + 0.5) / n) * 100).toFixed(2);
          return (
            <path
              key={name}
              d={`M${x} 0C${x} 55 50 45 50 100`}
              vectorEffect="non-scaling-stroke"
            />
          );
        })}
      </svg>
      <div className={styles.card}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        <span className={styles.count}>{String(n).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
