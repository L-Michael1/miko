import { cssVars } from "~/lib/style";
import NameSwap from "./NameSwap";
import styles from "./Headline.module.css";

const LINE_DELAYS = [120, 230, 320];

type Props = {
  lines: readonly string[];
  swap?: { word: string; to: string };
};

export default function Headline({ lines, swap }: Props) {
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
              {renderLine(line, swap)}
            </span>
          </span>
        ))}
      </h1>
    </div>
  );
}

function renderLine(line: string, swap: Props["swap"]) {
  const at = swap ? line.indexOf(swap.word) : -1;
  if (!swap || at < 0) return line;
  return (
    <NameSwap
      before={line.slice(0, at)}
      from={swap.word}
      to={swap.to}
      after={line.slice(at + swap.word.length)}
    />
  );
}
