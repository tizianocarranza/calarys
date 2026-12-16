import Link from "next/link";

import { type Post, formatPostDate } from "../../posts";

import styles from "./post-list.module.css";

type PostListProps = {
  posts: Post[];
};

export function PostList({ posts }: PostListProps) {
  if (posts.length === 0) {
    return <p className={styles.empty}>No posts yet.</p>;
  }

  return (
    <ol className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link href={`/blog/${post.slug}`} className={styles.link}>
            <span className={styles.title}>{post.title}</span>

            <time className={styles.date} dateTime={post.date}>
              {formatPostDate(post.date)}
            </time>
          </Link>
        </li>
      ))}
    </ol>
  );
}
