import { describe, expect, test } from "vitest";
import { revealDelays } from "./motion";

describe("revealDelays", () => {
  const delays = revealDelays(12);

  test("starts at start and ends at start + span", () => {
    expect(delays[0]).toBe(640);
    expect(delays.at(-1)).toBe(640 + 560);
    expect(revealDelays(5, 100, 400)).toMatchObject({ 0: 100, 4: 500 });
  });

  test("never decreases", () => {
    delays
      .slice(1)
      .forEach((d, i) => expect(d).toBeGreaterThanOrEqual(delays[i]!));
  });

  test("its gaps shrink", () => {
    const gaps = delays.slice(1).map((d, i) => d - delays[i]!);
    expect(gaps[0]).toBeGreaterThan(gaps.at(-1)!);
    gaps
      .slice(1)
      .forEach((g, i) => expect(g).toBeLessThanOrEqual(gaps[i]! + 1));
  });

  test("handles one item and none", () => {
    expect(revealDelays(1)).toEqual([640]);
    expect(revealDelays(0)).toEqual([]);
  });
});
