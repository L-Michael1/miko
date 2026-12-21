import { useRouter } from "next/router";
import { useEffect, useRef, type ReactNode } from "react";
import { license, profile } from "~/content";
import { cssVars } from "~/lib/style";
import styles from "./AppShell.module.css";
import Nav from "./Nav";

/**
 * Rendered once in _app so the chrome persists across routes: the wall wash,
 * the floating nav, then the page column and the footer. The intro plays on the first load only;
 * a client-side navigation instead fades the new page up as one block.
 */
export default function AppShell({ children }: { children: ReactNode }) {
  const { events, pathname } = useRouter();
  const navigated = useRef(false);

  useEffect(() => {
    const onStart = () => {
      navigated.current = true;
      document.documentElement.classList.remove("is-intro");
    };
    events.on("routeChangeStart", onStart);
    return () => events.off("routeChangeStart", onStart);
  }, [events]);

  return (
    <div className={styles.shell}>
      <div className={styles.wash} data-intro="lights" aria-hidden="true" />
      <Nav />
      <main className={styles.page}>
        <div
          key={pathname}
          className={styles.route}
          data-enter={navigated.current ? "" : undefined}
        >
          {children}
        </div>
        <footer
          className={styles.footer}
          data-intro="fade"
          style={cssVars({ "--intro-dur": "400ms", "--d": "1300ms" })}
        >
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
          {profile.name} · <a href={license.href}>{license.label}</a>
        </footer>
      </main>
    </div>
  );
}
