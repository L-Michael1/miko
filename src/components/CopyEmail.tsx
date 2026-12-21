import { useState } from "react";
import { home, profile } from "~/content";
import styles from "./CopyEmail.module.css";

type Result = { ok: boolean; attempt: number };

export default function CopyEmail() {
  const [result, setResult] = useState<Result | null>(null);

  const copy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      ok = false;
    }
    setResult((last) => ({ ok, attempt: (last?.attempt ?? 0) + 1 }));
  };

  return (
    <>
      <button
        type="button"
        className={styles.email}
        onClick={() => void copy()}
      >
        <span className={styles.address}>{profile.email}</span>
        <small className={styles.hint}>{home.now.copy}</small>
      </button>
      <p className={styles.status} role="status" aria-live="polite">
        {result && (
          <span key={result.attempt} className={styles.message} data-pop="">
            {result.ok ? home.now.copied : home.now.copyFailed}
          </span>
        )}
      </p>
    </>
  );
}
