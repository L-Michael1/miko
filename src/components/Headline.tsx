import { cssVars } from "~/lib/style";
import Scramble from "./Scramble";
import styles from "./Headline.module.css";

/** Line rise delays from the intro table: the gaps shrink as lines overlap. */
const LINE_DELAYS = [120, 230, 320];

type Props = {
  lines: readonly string[];
  /** A word in the headline that scrambles into another on hover. */
  scramble?: { word: string; to: string };
};

/** The display headline: three lines, each rising out of its own mask. */
export default function Headline({ lines, scramble }: Props) {
  return (
    <div className={styles.wrap}>
      <h1 className={styles.headline} aria-label={lines.join(" ")}>
        {lines.map((line, i) => (
          <span key={line} className={styles.mask}>
            <span
              className={styles.line}
              data-intro="rise"
              style={cssVars({ "--d": `${LINE_DELAYS[i] ?? 0}ms` })}
            >
              {renderLine(line, scramble)}
            </span>
          </span>
        ))}
      </h1>
    </div>
  );
}

function renderLine(line: string, scramble: Props["scramble"]) {
  const at = scramble ? line.indexOf(scramble.word) : -1;
  if (!scramble || at < 0) return line;
  return (
    <>
      {line.slice(0, at)}
      <Scramble from={scramble.word} to={scramble.to} />
      {line.slice(at + scramble.word.length)}
    </>
  );
}
