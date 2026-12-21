import {
  DAY_START_HOUR,
  NIGHT_START_HOUR,
  gradeForHour,
  type Grade,
} from "~/content";

export const GRADE_STORAGE_KEY = "miko-grade";
export const INTRO_MS = 2600;
export const themeColors: Record<Grade, string> = {
  night: "#0c0b0f",
  day: "#f6f2ea",
};

const LOCALHOST = /^(localhost|127\.0\.0\.1)$/;

/**
 * Runs in <head> before first paint: picks the grade from the visitor's clock,
 * lets a session override win, and on localhost lets ?grade=day|night win for
 * testing. Then it starts the intro. Keep it in step with readOverride below.
 */
export const gradeScript = `(function () {
  var d = document.documentElement;
  var h = new Date().getHours();
  var g = h >= ${DAY_START_HOUR} && h < ${NIGHT_START_HOUR} ? "day" : "night";
  try {
    var s = sessionStorage.getItem("${GRADE_STORAGE_KEY}");
    if (s === "day" || s === "night") g = s;
  } catch (e) {}
  if (${LOCALHOST.toString()}.test(location.hostname)) {
    var q = new URLSearchParams(location.search).get("grade");
    if (q === "day" || q === "night") g = q;
  }
  d.setAttribute("data-theme", g);
  var m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", g === "day" ? "${themeColors.day}" : "${
    themeColors.night
  }");
  d.classList.add("is-intro");
  setTimeout(function () { d.classList.remove("is-intro"); }, ${INTRO_MS});
})();`;

function isGrade(value: unknown): value is Grade {
  return value === "day" || value === "night";
}

/** The grade the visitor picked for this session, or null to follow the clock. */
export function readOverride(): Grade | null {
  if (LOCALHOST.test(location.hostname)) {
    const q = new URLSearchParams(location.search).get("grade");
    if (isGrade(q)) return q;
  }
  try {
    const s = sessionStorage.getItem(GRADE_STORAGE_KEY);
    return isGrade(s) ? s : null;
  } catch {
    return null;
  }
}

export function saveOverride(grade: Grade) {
  try {
    sessionStorage.setItem(GRADE_STORAGE_KEY, grade);
  } catch {
    // Storage can be blocked; the toggle still works for this page view.
  }
}

export function currentGrade(): Grade {
  const g = document.documentElement.getAttribute("data-theme");
  return isGrade(g) ? g : "night";
}

export function clockGrade(): Grade {
  return gradeForHour(new Date().getHours());
}

export function applyGrade(grade: Grade) {
  document.documentElement.setAttribute("data-theme", grade);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColors[grade]);
}
