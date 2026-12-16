import { PostList } from "@/features/posts";
import { getPosts } from "@/features/posts/get-posts";

import styles from "./page.module.css";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>
          Aprender
          <br />
          en voz alta.
        </h1>

        <p className={styles.lead}>
          Notas sobre los conceptos que voy aprendiendo, explicados con mis
          palabras.
        </p>
      </header>

      <section aria-labelledby="notas" className={styles.posts}>
        <h2 id="notas" className={styles.sectionLabel}>
          Notas
        </h2>

        <PostList posts={posts} />
      </section>
    </main>
  );
}
