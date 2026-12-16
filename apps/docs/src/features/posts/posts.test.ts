import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  assertPostMetadata,
  formatPostDate,
  sortPosts,
} from "./posts";

const POSTS_DIR = path.resolve(import.meta.dirname, "../../content/posts");

describe("assertPostMetadata", () => {
  it("accepts complete metadata", () => {
    expect(() =>
      assertPostMetadata("ok", {
        title: "Title",
        description: "Description",
        date: "2026-12-16",
        tags: ["meta"],
      }),
    ).not.toThrow();
  });

  it("names every invalid field", () => {
    expect(() =>
      assertPostMetadata("bad", { title: "", date: "16/12/2026", tags: [1] }),
    ).toThrow('Post "bad" has invalid metadata: title, description, date (YYYY-MM-DD), tags.');
  });

  it("requires the metadata export", () => {
    expect(() => assertPostMetadata("none", undefined)).toThrow(
      "must export const metadata",
    );
  });
});

describe("sortPosts", () => {
  it("puts the newest first and breaks ties by title", () => {
    const sorted = sortPosts([
      { title: "B", date: "2026-01-01" },
      { title: "C", date: "2026-03-01" },
      { title: "A", date: "2026-01-01" },
    ]);

    expect(sorted.map((post) => post.title)).toEqual(["C", "A", "B"]);
  });
});

describe("formatPostDate", () => {
  it("formats in English without shifting the day", () => {
    expect(formatPostDate("2026-12-16")).toBe("Dec 16, 2026");
  });
});

describe("posts in src/content/posts", () => {
  const files = readdirSync(POSTS_DIR).filter((file) => file.endsWith(".mdx"));

  it("includes the template", () => {
    expect(files).toContain("_template.mdx");
  });

  it("uses kebab-case file names and exports metadata in every post", () => {
    for (const file of files) {
      const source = readFileSync(path.join(POSTS_DIR, file), "utf8");

      expect(file).toMatch(/^_?[a-z0-9]+(-[a-z0-9]+)*\.mdx$/);
      expect(source).toMatch(/^export const metadata = \{/m);
    }
  });
});
