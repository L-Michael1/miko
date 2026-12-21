import type { ReactNode } from "react";
import styles from "./Card.module.css";

type Props = {
  media: ReactNode;
  children: ReactNode;
  labelledBy?: string;
  /** Rises in as one block during the intro; its contents don't stagger. */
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
