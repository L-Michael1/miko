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
