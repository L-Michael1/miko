import { describe, expect, test } from "vitest";
import {
  DAY_START_HOUR,
  NIGHT_START_HOUR,
  formatTenure,
  gradeForHour,
  roles,
  type YearMonth,
} from "./content";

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

describe("formatTenure", () => {
  test("a current role runs to Present", () => {
    expect(formatTenure({ year: 2026, month: 11 }, "present")).toBe(
      "Nov 2026 – Present",
    );
  });

  test("an end with no month shows the year alone", () => {
    expect(formatTenure({ year: 2025, month: 11 }, { year: 2026 })).toBe(
      "Nov 2025 – 2026",
    );
  });

  test("months at both ends", () => {
    expect(
      formatTenure({ year: 2021, month: 9 }, { year: 2021, month: 12 }),
    ).toBe("Sep 2021 – Dec 2021");
  });

  test("January and a start with no month", () => {
    expect(formatTenure({ year: 2020 }, { year: 2024, month: 1 })).toBe(
      "2020 – Jan 2024",
    );
  });
});

describe("roles", () => {
  const order = ({ year, month }: YearMonth) => year * 12 + (month ?? 0);

  test("are listed newest first", () => {
    const starts = roles.map((role) => order(role.start));
    expect(starts).toEqual([...starts].sort((a, b) => b - a));
  });

  test("only the newest role is current", () => {
    expect(roles.map((role) => role.end === "present")).toEqual(
      roles.map((_, i) => i === 0),
    );
  });
});
