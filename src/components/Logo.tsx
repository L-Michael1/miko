import type { SVGProps } from "react";
import styles from "./Logo.module.css";

export const LOGO_PATH = "M6 34V18a8 8 0 0 1 16 0v16M22 18a8 8 0 0 1 16 0v16";

/** The miko mark: a monoline m and an ember dot that glows like a lit LED. */
export default function Logo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 56 40"
      role="img"
      aria-label="miko"
      className={className ? `${styles.logo} ${className}` : styles.logo}
      {...props}
    >
      <path d={LOGO_PATH} />
      <circle cx="48" cy="32" r="3.4" />
    </svg>
  );
}
