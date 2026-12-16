import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { type Post, assertPostMetadata, getReadingMinutes, sortPosts } from "./posts";

const POSTS_DIR = path.join(process.cwd(), "src/content/posts");

/** Slugs of every post: the .mdx file names in src/content/posts. */
export async function getPostSlugs(): Promise<string[]> {
  const files = await readdir(POSTS_DIR);

  return files
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.slice(0, -".mdx".length));
}

export async function getPost(slug: string): Promise<Post> {
  const [source, mod] = await Promise.all([
    readFile(path.join(POSTS_DIR, `${slug}.mdx`), "utf8"),
    import(`@/content/posts/${slug}.mdx`),
  ]);

  assertPostMetadata(slug, mod.metadata);

  return {
    ...mod.metadata,
    slug,
    readingMinutes: getReadingMinutes(source),
  };
}

/** Every post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const slugs = await getPostSlugs();

  return sortPosts(await Promise.all(slugs.map(getPost)));
}
