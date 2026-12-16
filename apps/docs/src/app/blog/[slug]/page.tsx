import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatPostDate } from "@/features/posts";
import { getPost, getPostSlugs } from "@/features/posts/get-posts";

import styles from "./page.module.css";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  return {
    title: `${post.title} — Calarys`,
    description: post.description,
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const slugs = await getPostSlugs();

  if (!slugs.includes(slug)) notFound();

  const [post, { default: Content }] = await Promise.all([
    getPost(slug),
    import(`@/content/posts/${slug}.mdx`),
  ]);

  return (
    <main className={styles.page}>
      <article>
        <header className={styles.header}>
          <Link href="/" className={styles.back}>
            ← Notas
          </Link>

          <p className={styles.meta}>
            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min de lectura</span>
          </p>

          <h1 className={styles.title}>{post.title}</h1>

          <p className={styles.description}>{post.description}</p>
        </header>

        <div className={styles.prose}>
          <Content />
        </div>
      </article>
    </main>
  );
}
