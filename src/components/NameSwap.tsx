import styles from "./NameSwap.module.css";

export default function NameSwap({ from, to }: { from: string; to: string }) {
  return (
    <span className={styles.swap}>
      <span className={styles.from}>{from}</span>
      <span className={styles.to} aria-hidden="true">
        {to}
      </span>
    </span>
  );
}
