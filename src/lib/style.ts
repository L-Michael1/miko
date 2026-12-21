import type { CSSProperties } from "react";

/** Inline custom properties, e.g. cssVars({ "--d": "120ms" }). */
export function cssVars(vars: Record<`--${string}`, string>): CSSProperties {
  return vars as CSSProperties;
}
