import styles from "./NameSwap.module.css";

// Both words share one grid cell, so the cell is as wide as the longer word
// and the line never reflows while they crossfade.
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
