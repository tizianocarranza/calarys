import { PostList } from "@/features/posts";
import { getPosts } from "@/features/posts/get-posts";

import styles from "./page.module.css";

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className={styles.page}>
      <p className={styles.intro}>
        Notes on software engineering and interface design.
      </p>

      <PostList posts={posts} />
    </main>
  );
}
