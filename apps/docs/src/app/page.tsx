import { ComponentShowcase } from "../shared/components";
import styles from "./page.module.css";
import { ThinkingIndicatorDemo } from "../registry/thinking-indicator/thinking-indicator-demo";

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <h1 className={styles.title}>
          Designed
          <br />
          with intention.
        </h1>

        <div className={styles.explore}>
          <div className={styles.exploreLine} />

          <span className={styles.exploreLabel}>EXPLORE CALARYS</span>
        </div>
      </section>

      <ComponentShowcase
        items={[
          {
            id: "thinking-indicator",
            component: (
              <ThinkingIndicatorDemo
                size={360}
                answer="CSS first"
                color="#c8641a"
                accentColor="#a84a00"
              />
            ),
          },
        ]}
      />
    </main>
  );
}
