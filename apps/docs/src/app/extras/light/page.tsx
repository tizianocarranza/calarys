import type { Metadata } from "next";
import Link from "next/link";

import {
  ComponentSource,
  ComponentTabs,
  ComponentUsage,
  getComponentSource,
} from "@/features/component-docs";
import {
  LightSourcePlayground,
  lightSourceDefinition,
} from "@/features/extras";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Light — Calarys",
  description: lightSourceDefinition.description,
};

export default async function LightPage() {
  const sourceFiles = await getComponentSource("light-source", "extras");

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/extras" className={styles.eyebrow}>
          Extras
        </Link>

        <div className={styles.titleRow}>
          <h1>Light</h1>

          <span className={styles.version}>
            v{lightSourceDefinition.version}
          </span>
        </div>

        <p>{lightSourceDefinition.description}</p>
      </header>

      <ComponentTabs
        preview={<LightSourcePlayground />}
        code={<ComponentSource files={sourceFiles} />}
        usage={<ComponentUsage
            definition={lightSourceDefinition}
            importPath="@calarys/ui/light"
          />}
      />
    </main>
  );
}
