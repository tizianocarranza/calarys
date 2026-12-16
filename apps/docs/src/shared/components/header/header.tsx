import Link from "next/link";

import styles from "./header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        Calarys
      </Link>

      <a
        href="https://github.com/tizianocarranza/calarys"
        className={styles.link}
      >
        GitHub
      </a>
    </header>
  );
}
