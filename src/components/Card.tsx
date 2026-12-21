import type { ReactNode } from "react";
import styles from "./Card.module.css";

type Props = {
  media: ReactNode;
  children: ReactNode;
  labelledBy?: string;
  intro?: boolean;
};

export default function Card({ media, children, labelledBy, intro }: Props) {
  return (
    <section
      className={styles.card}
      aria-labelledby={labelledBy}
      data-intro={intro ? "card" : undefined}
    >
      {media}
      <div className={styles.body}>{children}</div>
    </section>
  );
}
