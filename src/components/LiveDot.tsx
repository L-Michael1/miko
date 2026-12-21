import styles from "./LiveDot.module.css";

export default function LiveDot({ className }: { className?: string }) {
  return (
    <span
      className={className ? `${styles.dot} ${className}` : styles.dot}
      aria-hidden="true"
    />
  );
}
