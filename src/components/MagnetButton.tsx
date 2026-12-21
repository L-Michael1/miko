import type { PointerEvent, ReactNode } from "react";
import styles from "./MagnetButton.module.css";

const PULL = { x: 0.25, y: 0.35 };

function canMagnet() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function restingCentre(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const { m41, m42 } = new DOMMatrix(getComputedStyle(el).transform);
  return {
    x: rect.left - m41 + rect.width / 2,
    y: rect.top - m42 + rect.height / 2,
  };
}

function setOffset(el: HTMLElement, x: number, y: number) {
  el.style.setProperty("--mx", `${x}px`);
  el.style.setProperty("--my", `${y}px`);
}

export default function MagnetButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  const onPointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse" || !canMagnet()) return;
    const el = event.currentTarget;
    const centre = restingCentre(el);
    setOffset(
      el,
      (event.clientX - centre.x) * PULL.x,
      (event.clientY - centre.y) * PULL.y,
    );
  };

  return (
    <a
      className={styles.button}
      href={href}
      data-shimmer=""
      onPointerMove={onPointerMove}
      onPointerLeave={(event) => setOffset(event.currentTarget, 0, 0)}
    >
      {children}
    </a>
  );
}
