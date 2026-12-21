/**
 * Entrance delays for a run of items that should feel like one gesture: each
 * delay follows an ease-out curve, so the gaps between items shrink as the run
 * goes on. The first item starts at `startMs`, the last at `startMs + spanMs`.
 */
export function revealDelays(
  count: number,
  startMs = 640,
  spanMs = 560,
): number[] {
  return Array.from({ length: count }, (_, i) => {
    const t = count > 1 ? i / (count - 1) : 0;
    return Math.round(startMs + spanMs * (1 - (1 - t) ** 2));
  });
}
