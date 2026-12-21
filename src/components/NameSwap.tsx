import { useEffect, useRef } from "react";
import styles from "./NameSwap.module.css";

type Props = { before: string; from: string; to: string; after: string };

export default function NameSwap({ before, from, to, after }: Props) {
  const shiftRef = useRef<HTMLSpanElement>(null);
  const cellRef = useRef<HTMLSpanElement>(null);
  const fromRef = useRef<HTMLSpanElement>(null);
  const toRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const shift = shiftRef.current;
    const cell = cellRef.current;
    const fromEl = fromRef.current;
    const toEl = toRef.current;
    if (!shift || !cell || !fromEl || !toEl) return;
    const measure = () => {
      const gap =
        fromEl.getBoundingClientRect().width -
        toEl.getBoundingClientRect().width;
      shift.style.setProperty("--centre-shift", `${gap / 2}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(cell);
    return () => observer.disconnect();
  }, [from, to]);

  return (
    <span className={styles.root}>
      <span ref={shiftRef} className={styles.shift}>
        {before}
        <span ref={cellRef} className={styles.cell}>
          <span ref={fromRef} className={styles.from}>
            {from}
          </span>
          <span ref={toRef} className={styles.to} aria-hidden="true">
            {to}
          </span>
        </span>
        {after}
      </span>
    </span>
  );
}
