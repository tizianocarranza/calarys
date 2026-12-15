import type { Metadata } from "next";
import Link from "next/link";

import { PageIntro } from "@/shared/components";

import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Extras — Calarys",
  description:
    "Optional layers you can add on top of Calarys components: a shared light and materials chosen by role.",
};

const extras = [
  {
    href: "/extras/light",
    name: "Light",
    description:
      "An optional pointer-driven light. Wrap a section in it and the components inside shade, highlight and cast shadows from the same source.",
  },
  {
    href: "/extras/materials",
    name: "Materials",
    description:
      "Built on the light: inside a finish, each part of a component takes the material its role implies.",
  },
];

export default function ExtrasPage() {
  return (
    <PageIntro
      eyebrow="Extras"
      title="Extras"
      description="Every component works on its own. Extras are optional layers you can add on top, imported separately from @calarys/ui/light."
    >
      <ul className={styles.list}>
        {extras.map((extra) => (
          <li key={extra.href}>
            <Link href={extra.href} className={styles.item}>
              <span className={styles.name}>{extra.name}</span>

              <span className={styles.description}>
                {extra.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </PageIntro>
  );
}
