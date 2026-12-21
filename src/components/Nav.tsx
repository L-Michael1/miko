import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "~/content";
import { cssVars } from "~/lib/style";
import GradeToggle from "./GradeToggle";
import Logo from "./Logo";
import styles from "./Nav.module.css";

type Inset = { left: number; right: number };

export default function Nav() {
  const { pathname } = useRouter();
  const active = navLinks.findIndex((link) => link.href === pathname);
  const linksRef = useRef<HTMLDivElement>(null);
  const [inset, setInset] = useState<Inset | null>(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const box = linksRef.current;
    if (!box) return;
    const measure = () => {
      const link = box.querySelector<HTMLElement>('[aria-current="page"]');
      if (!link) return;
      setInset({
        left: link.offsetLeft,
        right: box.clientWidth - link.offsetLeft - link.offsetWidth,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!inset || animate) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setAnimate(true));
    });
    return () => cancelAnimationFrame(frame);
  }, [inset, animate]);

  return (
    <header className={styles.bar}>
      <nav className={styles.nav} aria-label="Main">
        <Link href="/" className={styles.home}>
          <Logo className={styles.logo} data-intro="fade" />
        </Link>
        <div
          ref={linksRef}
          className={styles.links}
          data-ready={inset ? "" : undefined}
          data-animate={animate ? "" : undefined}
          style={
            inset
              ? cssVars({ "--l": `${inset.left}px`, "--r": `${inset.right}px` })
              : undefined
          }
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
