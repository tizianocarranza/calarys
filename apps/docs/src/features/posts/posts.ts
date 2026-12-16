export type PostMetadata = {
  title: string;
  description: string;
  /** Publication date as YYYY-MM-DD. */
  date: string;
  tags?: string[];
};

export type Post = PostMetadata & {
  slug: string;
  readingMinutes: number;
};

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const WORDS_PER_MINUTE = 220;

/** Checks the `metadata` a post exports, so a typo fails the build. */
export function assertPostMetadata(
  slug: string,
  value: unknown,
): asserts value is PostMetadata {
  const metadata = value as Partial<PostMetadata> | undefined;
  const problems: string[] = [];

  if (!metadata || typeof metadata !== "object") {
    throw new Error(`Post "${slug}" must export const metadata = { … }.`);
  }

  if (typeof metadata.title !== "string" || !metadata.title.trim()) {
    problems.push("title");
  }

  if (
    typeof metadata.description !== "string" ||
    !metadata.description.trim()
  ) {
    problems.push("description");
  }

  if (
    typeof metadata.date !== "string" ||
    !DATE_PATTERN.test(metadata.date) ||
    Number.isNaN(Date.parse(metadata.date))
  ) {
    problems.push("date (YYYY-MM-DD)");
  }

  if (
    metadata.tags !== undefined &&
    (!Array.isArray(metadata.tags) ||
      metadata.tags.some((tag) => typeof tag !== "string"))
  ) {
    problems.push("tags");
  }

  if (problems.length > 0) {
    throw new Error(
      `Post "${slug}" has invalid metadata: ${problems.join(", ")}.`,
    );
  }
}

/** Newest first; posts from the same day keep alphabetical order. */
export function sortPosts<T extends Pick<Post, "date" | "title">>(
  posts: T[],
): T[] {
  return [...posts].sort(
    (a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title),
  );
}

/** Minutes to read an MDX source, ignoring imports, exports and tags. */
export function getReadingMinutes(source: string): number {
  const text = source
    .replace(/^(import|export)\s[\s\S]*?(;|\n\n)/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`>[\]()-]/g, " ");
  const words = text.split(/\s+/).filter(Boolean).length;

  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** "2026-12-16" → "16 de diciembre de 2026", independent of the time zone. */
export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat("es-AR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}
