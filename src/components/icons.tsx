import type { ReactNode, SVGProps } from "react";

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
  sun: monoline(
    <>
      <circle cx="8" cy="8" r="2.8" />
      <path d="M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.06 1.06M11.54 11.54l1.06 1.06M3.4 12.6l1.06-1.06M11.54 4.46l1.06-1.06" />
    </>,
  ),
  moon: monoline(
    <path d="M13.5 9.7A5.8 5.8 0 0 1 6.3 2.5a5.8 5.8 0 1 0 7.2 7.2Z" />,
  ),
} satisfies Record<string, (p: IconProps) => JSX.Element>;

export type IconName = keyof typeof icons;
