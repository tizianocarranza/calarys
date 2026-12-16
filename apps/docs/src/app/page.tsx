import { PostList } from "@/features/posts";
import { getPosts } from "@/features/posts/get-posts";

import styles from "./page.module.css";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <h1 className={styles.title}>
          Designed
          <br />
          with intention.
        </h1>

        <p className={styles.lead}>
          Notes on software engineering and interface design.
        </p>
      </header>

      <section aria-labelledby="posts" className={styles.posts}>
        <h2 id="posts" className={styles.sectionLabel}>
          Posts
        </h2>

        <PostList posts={posts} />
      </section>
    </main>
  );
}
