import Link from "next/link";
import { useRouter } from "next/router";
import { navLinks } from "~/content";
import { cssVars } from "~/lib/style";
import GradeToggle from "./GradeToggle";
import Logo from "./Logo";
import styles from "./Nav.module.css";

/** The floating pill nav: the logo mark, the page links and the grade toggle. */
export default function Nav() {
  const { pathname } = useRouter();
  const active = navLinks.findIndex((link) => link.href === pathname);

  return (
    <header className={styles.bar}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.home}>
          <Logo className={styles.logo} data-intro="fade" />
        </Link>
        <div
          className={styles.links}
          style={cssVars({
            "--n": String(navLinks.length),
            "--i": String(Math.max(active, 0)),
          })}
        >
          <span
            className={styles.indicator}
            data-hidden={active < 0 ? "" : undefined}
            aria-hidden="true"
          />
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.link}
              aria-current={link.href === pathname ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <GradeToggle />
      </nav>
    </header>
  );
}
