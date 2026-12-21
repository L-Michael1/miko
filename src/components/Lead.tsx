import Image from "next/image";
import { Fragment, type ReactNode } from "react";
import type { Segment } from "~/content";
import { revealDelays } from "~/lib/motion";
import { cssVars } from "~/lib/style";
import styles from "./Lead.module.css";

/**
 * The lead paragraph: muted text with serif accents and inline product chips.
 * Words blur in one by one during the intro, on eased delays.
 */
export default function Lead({ segments }: { segments: readonly Segment[] }) {
  const words = toWords(segments);
  const delays = revealDelays(words.length);

  return (
    <p className={styles.lead}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span
            className={styles.word}
            data-intro="blur"
            style={cssVars({ "--d": `${delays[i] ?? 0}ms` })}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </p>
  );
}

/**
 * Splits segments into words. Pieces with no whitespace between them stay one
 * word, so punctuation never wraps away from the chip or accent before it.
 */
function toWords(segments: readonly Segment[]): ReactNode[][] {
  const words: ReactNode[][] = [];
  let joined = false;
  const push = (node: ReactNode) => {
    const last = words.at(-1);
    if (joined && last)
      last.push(<Fragment key={last.length}>{node}</Fragment>);
    else words.push([<Fragment key={0}>{node}</Fragment>]);
    joined = true;
  };

  for (const segment of segments) {
    if (segment.kind === "text") {
      for (const token of segment.text.split(/(\s+)/)) {
        if (!token) continue;
        if (/^\s+$/.test(token)) joined = false;
        else push(token);
      }
    } else if (segment.kind === "accent") {
      push(<em className={styles.accent}>{segment.text}</em>);
    } else {
      push(
        <a className={styles.chip} href={segment.href}>
          <Image
            className={styles.chipIcon}
            src={segment.iconSrc}
            alt=""
            width={20}
            height={20}
          />
          {segment.label}
        </a>,
      );
    }
  }
  return words;
}
