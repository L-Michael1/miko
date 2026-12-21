import { useEffect, useState } from "react";
import type { Grade } from "~/content";
import {
  applyGrade,
  clockGrade,
  currentGrade,
  readOverride,
  saveOverride,
} from "~/lib/grade";
import { icons } from "./icons";
import styles from "./GradeToggle.module.css";

const CLOCK_CHECK_MS = 60_000;

const labels: Record<Grade, string> = {
  night: "Switch to day grade",
  day: "Switch to night grade",
};

export default function GradeToggle() {
  const [grade, setGrade] = useState<Grade | null>(null);

  useEffect(() => {
    setGrade(currentGrade());
    const id = window.setInterval(() => {
      if (readOverride()) return;
      const next = clockGrade();
      applyGrade(next);
      setGrade(next);
    }, CLOCK_CHECK_MS);
    return () => window.clearInterval(id);
  }, []);

  const flip = () => {
    const next = currentGrade() === "night" ? "day" : "night";
    applyGrade(next);
    saveOverride(next);
    setGrade(next);
  };

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={flip}
      aria-label={grade ? labels[grade] : "Switch grade"}
    >
      <icons.moon className={`${styles.icon} ${styles.moon}`} />
      <icons.sun className={`${styles.icon} ${styles.sun}`} />
    </button>
  );
}
