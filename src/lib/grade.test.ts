import { runInNewContext } from "node:vm";
import { describe, expect, test } from "vitest";
import { gradeForHour, type Grade } from "~/content";
import { GRADE_STORAGE_KEY, gradeScript, themeColors } from "./grade";

type Visit = {
  hour: number;
  stored?: string;
  hostname?: string;
  search?: string;
};

function runGradeScript({
  hour,
  stored,
  hostname = "heymiko.vercel.app",
  search = "",
}: Visit) {
  const attributes = new Map<string, string>();
  const classes = new Set<string>();
  let themeColor = "";

  runInNewContext(gradeScript, {
    document: {
      documentElement: {
        setAttribute: (name: string, value: string) =>
          attributes.set(name, value),
        classList: {
          add: (name: string) => classes.add(name),
          remove: (name: string) => classes.delete(name),
        },
      },
      querySelector: () => ({
        setAttribute: (_name: string, value: string) => (themeColor = value),
      }),
    },
    sessionStorage: {
      getItem: (key: string) =>
        key === GRADE_STORAGE_KEY ? stored ?? null : null,
    },
    location: { hostname, search },
    Date: class {
      getHours() {
        return hour;
      }
    },
    URLSearchParams,
    setTimeout: () => 0,
  });

  return {
    grade: attributes.get("data-theme") as Grade | undefined,
    themeColor,
    intro: classes.has("is-intro"),
  };
}

describe("gradeScript", () => {
  test("picks the same grade as gradeForHour for every hour", () => {
    for (let hour = 0; hour < 24; hour++) {
      expect(runGradeScript({ hour }).grade).toBe(gradeForHour(hour));
    }
  });

  test("a session override beats the clock", () => {
    expect(runGradeScript({ hour: 12, stored: "night" }).grade).toBe("night");
    expect(runGradeScript({ hour: 23, stored: "day" }).grade).toBe("day");
  });

  test("ignores a stored value that isn't a grade", () => {
    expect(runGradeScript({ hour: 12, stored: "dusk" }).grade).toBe("day");
  });

  test("?grade= wins on localhost only", () => {
    const query = { hour: 12, search: "?grade=night" };
    expect(runGradeScript({ ...query, hostname: "localhost" }).grade).toBe(
      "night",
    );
    expect(runGradeScript(query).grade).toBe("day");
  });

  test("sets the browser theme colour to match the grade", () => {
    expect(runGradeScript({ hour: 12 }).themeColor).toBe(themeColors.day);
    expect(runGradeScript({ hour: 2 }).themeColor).toBe(themeColors.night);
  });

  test("starts the intro", () => {
    expect(runGradeScript({ hour: 12 }).intro).toBe(true);
  });
});
