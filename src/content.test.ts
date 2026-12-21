import { describe, expect, test } from "vitest";
import { DAY_START_HOUR, NIGHT_START_HOUR, gradeForHour } from "./content";

describe("gradeForHour", () => {
  test.each([
    [0, "night"],
    [4, "night"],
    [5, "day"],
    [16, "day"],
    [17, "night"],
    [23, "night"],
  ] as const)("%i:00 is %s", (hour, grade) => {
    expect(gradeForHour(hour)).toBe(grade);
  });

  test("the boundaries are the exported start hours", () => {
    expect(gradeForHour(DAY_START_HOUR - 1)).toBe("night");
    expect(gradeForHour(DAY_START_HOUR)).toBe("day");
    expect(gradeForHour(NIGHT_START_HOUR - 1)).toBe("day");
    expect(gradeForHour(NIGHT_START_HOUR)).toBe("night");
  });
});
