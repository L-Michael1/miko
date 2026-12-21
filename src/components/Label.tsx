import type { HTMLAttributes } from "react";
import styles from "./Label.module.css";

type Props = HTMLAttributes<HTMLElement> & { as?: "h2" | "p" };

export default function Label({ as: Tag = "p", className, ...props }: Props) {
  return (
    <Tag
      className={className ? `${styles.label} ${className}` : styles.label}
      {...props}
    />
  );
}
