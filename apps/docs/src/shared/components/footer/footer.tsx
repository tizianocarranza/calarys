import Link from "next/link";

import styles from "./footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© 2026 Calarys</span>

      <nav className={styles.legal} aria-label="Legal">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}
