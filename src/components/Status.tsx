import type { ReactNode } from "react";
import LiveDot from "./LiveDot";
import styles from "./Status.module.css";

export default function Status({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={className ? `${styles.status} ${className}` : styles.status}>
      <LiveDot />
      {children}
    </p>
  );
}
