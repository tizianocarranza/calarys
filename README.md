# Calarys

Notes on software engineering and interface design.

Calarys is a blog built with Next.js. Posts are MDX, so they can include code and interactive React demos. (It started as a React component library; that code lives in git history.)

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript 5** (strict)
- **MDX** via `@next/mdx`
- **CSS Modules**, **Tailwind CSS v4** (layout), **Lenis** smooth scrolling
- **Vitest** + Testing Library
- **pnpm** (`pnpm@10.24.0`), deployed on Vercel

## Structure

```
calarys/
├── apps/docs/                 # the blog (package @calarys/blog; the folder keeps its name for Vercel)
│   └── src/
│       ├── app/               # routes: / (post list), /blog/[slug], /privacy, /terms
│       ├── content/posts/     # one .mdx file per post, plus _template.mdx
│       ├── features/posts/    # metadata validation, sorting, reading time, dates, post list
│       ├── shared/            # Navbar, Footer, PageIntro, global styles
│       └── mdx-components.tsx # how MDX elements render
└── .github/workflows/ci.yml   # lint, typecheck, test and build on every PR
```

## Commands

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

## Writing a post

1. Copy `apps/docs/src/content/posts/_template.mdx` to `apps/docs/src/content/posts/<slug>.mdx`. The kebab-case file name is the URL: `/blog/<slug>`.
2. Fill in the metadata:

   ```mdx
   export const metadata = {
     title: "Understanding CRDTs",
     description: "One sentence about what the post covers.",
     date: "2026-12-20", // YYYY-MM-DD
     tags: ["systems"],
   };
   ```

3. Write in Markdown. For a demo, import a React component and use it as a tag:

   ```mdx
   import { Demo } from "./demos/demo";

   <Demo />
   ```

The post appears on the home page automatically, newest first. Files that start with `_` are never published. If a metadata field is missing or the date is malformed, the build fails with a message that says what to fix.
