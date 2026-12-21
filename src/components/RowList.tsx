import { icons, type IconName } from "./icons";
import styles from "./RowList.module.css";

export type Row = {
  key: string;
  icon: IconName;
  name: string;
  detail: string;
  href?: string;
};

export default function RowList({
  rows,
  className,
}: {
  rows: readonly Row[];
  className?: string;
}) {
  return (
    <ul className={className ? `${styles.rows} ${className}` : styles.rows}>
      {rows.map(({ key, icon, name, detail, href }) => {
        const Icon = icons[icon];
        const content = (
          <>
            <Icon className={styles.icon} />
            <strong className={styles.name}>{name}</strong>
            <span className={styles.sep} aria-hidden="true">
              _
            </span>
            <span className={styles.desc}>{detail}</span>
          </>
        );
        return (
          <li key={key} className={styles.item}>
            {href ? (
              <a className={styles.row} href={href}>
                {content}
              </a>
            ) : (
              <span className={styles.row}>{content}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
