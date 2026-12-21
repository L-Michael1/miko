import type { ReactNode, SVGProps } from "react";
import { LOGO_PATH } from "./Logo";

type IconProps = SVGProps<SVGSVGElement>;

/** A 16 px monoline glyph: stroke in currentColor, width 1.4, round caps. */
function monoline(children: ReactNode) {
  return function MonolineIcon(props: IconProps) {
    return (
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {children}
      </svg>
    );
  };
}

/** A 24 px filled brand glyph. */
function glyph(d: string) {
  return function GlyphIcon(props: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        {...props}
      >
        <path d={d} />
      </svg>
    );
  };
}

/**
 * Every icon the site draws by name. Content refers to these by key, so adding
 * an icon is one entry here and never a switch somewhere else.
 */
export const icons = {
  lifting: monoline(<path d="M2 6v4M4.5 4.5v7M11.5 4.5v7M14 6v4M4.5 8h7" />),
  hoops: monoline(
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2v12M3.8 3.8c2.4 2.2 2.4 6.2 0 8.4M12.2 3.8c-2.4 2.2-2.4 6.2 0 8.4" />
    </>,
  ),
  reading: monoline(
    <path d="M8 4.2C6.6 3.2 4.6 2.8 2 3v9.5c2.6-.2 4.6.2 6 1.2 1.4-1 3.4-1.4 6-1.2V3c-2.6-.2-4.6.2-6 1.2ZM8 4.2v9.5" />,
  ),
  priceDrop: monoline(
    <>
      <path d="M1.8 2.2h4.6l5 5-4.2 4.2-5-5Z" />
      <circle cx="4.3" cy="4.7" r=".8" />
      <path d="M12.8 9.4v4.9M10.9 12.4l1.9 1.9 1.9-1.9" />
    </>,
  ),
  terminal: monoline(
    <>
      <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
      <path d="m4.5 6.3 2.2 2-2.2 2M8.4 10.6h3" />
    </>,
  ),
  miko: function MikoIcon(props: IconProps) {
    return (
      <svg
        viewBox="0 -8 56 56"
        fill="none"
        stroke="currentColor"
        strokeWidth={4.2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <path d={LOGO_PATH} />
        <circle cx="48" cy="32" r="3.8" fill="var(--ember)" stroke="none" />
      </svg>
    );
  },
  calendarCheck: monoline(
    <>
      <rect x="2" y="3" width="12" height="11" rx="2" />
      <path d="M2 6.5h12M5.5 1.8v2.4M10.5 1.8v2.4M6 10.2l1.5 1.5 2.8-3" />
    </>,
  ),
  chatEyes: monoline(
    <path d="M3 2.5h10a1.5 1.5 0 0 1 1.5 1.5v6a1.5 1.5 0 0 1-1.5 1.5H7l-3 2.5v-2.5H3A1.5 1.5 0 0 1 1.5 10V4A1.5 1.5 0 0 1 3 2.5ZM6 5.8v1.6M10 5.8v1.6" />,
  ),
  paw: monoline(
    <>
      <path d="M8 8.6c-2 0-3.8 2.2-3.8 3.6 0 1.2 1 1.6 1.9 1.6.8 0 1.2-.4 1.9-.4s1.1.4 1.9.4c.9 0 1.9-.4 1.9-1.6 0-1.4-1.8-3.6-3.8-3.6Z" />
      <circle cx="3.1" cy="7.2" r="1.2" />
      <circle cx="6" cy="4.1" r="1.3" />
      <circle cx="10" cy="4.1" r="1.3" />
      <circle cx="12.9" cy="7.2" r="1.2" />
    </>,
  ),
  arrowUpRight: monoline(<path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />),
  sun: monoline(
    <>
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06" />
    </>,
  ),
  moon: monoline(
    <path d="M13.5 9.7A5.8 5.8 0 0 1 6.3 2.5a5.8 5.8 0 1 0 7.2 7.2Z" />,
  ),
  github: glyph(
    "M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z",
  ),
  linkedin: glyph(
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  ),
  email: function EmailIcon(props: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  },
} satisfies Record<string, (p: IconProps) => JSX.Element>;

export type IconName = keyof typeof icons;
