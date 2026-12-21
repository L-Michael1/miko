import { useEffect, useRef } from "react";

const SCRAMBLE_MS = 500;
const LETTERS = "abcdefghijklmnopqrstuvwxyz";

function canScramble() {
  return (
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Scramble({ from, to }: { from: string; to: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);
  const shown = useRef(from);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const run = (target: string) => {
    const node = ref.current;
    if (!node || !canScramble()) return;
    cancelAnimationFrame(frame.current);
    const source = shown.current;
    const start = performance.now();

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / SCRAMBLE_MS);
      const length = Math.round(
        source.length + (target.length - source.length) * p,
      );
      const settled = Math.floor(target.length * p);
      let text = target.slice(0, Math.min(settled, length));
      while (text.length < length) {
        text += LETTERS[Math.floor(Math.random() * LETTERS.length)];
      }
      shown.current = p < 1 ? text : target;
      node.textContent = shown.current;
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  return (
    <span
      ref={ref}
      onPointerEnter={() => run(to)}
      onPointerLeave={() => run(from)}
    >
      {from}
    </span>
  );
}
