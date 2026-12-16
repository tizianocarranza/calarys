import Link from "next/link";

import { type Post, formatPostDate } from "../../posts";

import styles from "./post-list.module.css";

type PostListProps = {
  posts: Post[];
};

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return <p className={styles.empty}>Todavía no hay notas publicadas.</p>;
  }

  return (
    <ol className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug} className={styles.item}>
          <Link href={`/blog/${post.slug}`} className={styles.link}>
            <span className={styles.meta}>
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min</span>
            </span>

            <span className={styles.title}>{post.title}</span>

            <span className={styles.description}>{post.description}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
