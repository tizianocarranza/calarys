# CLAUDE.md

Guidance for Claude Code (and other agents) working in this repository.

## Project overview

Calarys is a blog of notes on software engineering and interface design, written in English. The tone is minimal and professional. Posts are MDX, so they can embed code and interactive React demos. (It used to be a React component library; that code lives in git history.)

**The writing is the author's.** The point of the blog is that the author learns by explaining. Do not write, rewrite or "improve" post content unless explicitly asked; help with the site, demos, review questions and fixes instead.

It is a pnpm workspace with one app: `apps/docs` → `@calarys/blog` (Next.js 16.2, React 19.2, App Router). The folder keeps the name `docs` because the Vercel project's root directory points at it.

## Commands

Run from the repo root (pnpm only, never npm/yarn):

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build       # production build
pnpm lint        # ESLint
pnpm typecheck   # tsc --noEmit
pnpm test        # Vitest (jsdom + Testing Library)
```

Before finishing a change, run `pnpm lint`, `pnpm typecheck` and `pnpm test` (and `pnpm build` for routing, rendering or content changes). CI (`.github/workflows/ci.yml`) runs all four on every PR and on pushes to `main`.

## Next.js version warning

@apps/docs/AGENTS.md

Check `apps/docs/node_modules/next/dist/docs/` before relying on Next.js APIs from memory (e.g. route `params` are a `Promise` and must be awaited; MDX setup is in `01-app/02-guides/mdx.md`).

## Architecture

```
apps/docs/src/
├── app/
│   ├── layout.tsx            # fonts (Instrument Sans, Cormorant Garamond), Header, Footer, SmoothScrollProvider
│   ├── page.tsx              # home: one-line intro + PostList of every post
│   ├── blog/[slug]/page.tsx  # one post (generateStaticParams, dynamicParams = false)
│   └── privacy/, terms/      # PageIntro pages
├── content/posts/<slug>.mdx  # posts; each exports `metadata` { title, description, date "YYYY-MM-DD", tags? }; _template.mdx is never published
├── features/posts/
│   ├── posts.ts              # PostMetadata/Post types, assertPostMetadata, sortPosts, formatPostDate (pure, tested)
│   ├── get-posts.ts          # server only: reads the posts folder, imports each .mdx, validates metadata (skips files starting with "_")
│   └── components/post-list/ # list of posts on the home page
├── mdx-components.tsx        # required by @next/mdx: internal links via next/link, <pre> with data-lenis-prevent-horizontal
└── shared/                   # Header, Footer, PageIntro, SmoothScrollProvider, globals.css, tokens.css
```

- Every page is one centered column (`--column`, `--gutter` in `tokens.css`). Keep the design minimal: no hero sections, no decorative animation.
- A post's slug is its file name. Keep `_template.mdx`: the dynamic post import in `get-posts.ts` needs at least one .mdx file in the folder to compile. `get-posts.ts` is the only place that touches the file system; keep logic in `posts.ts` so it can be unit tested.
- Invalid metadata must fail the build (`assertPostMetadata`), not render a broken page.
- Post body styles live in `app/blog/[slug]/page.module.css` under `.prose`.
- Interactive demos for a post go next to it (e.g. `content/posts/demos/<name>.tsx`, `"use client"` when they use state or effects) and are imported from the MDX file.
- Site copy is in English (`lang="en"`, dates formatted `en-US`).

Smooth scrolling uses Lenis (`SmoothScrollProvider`). Lenis recomputes its scroll limit only when a `ResizeObserver` on `<html>` fires, so `<html>` must never get a fixed height (no `h-full` / `height: 100%`). Scrollable areas inside the page (code blocks, tables) need `data-lenis-prevent` (or a directional variant) to scroll natively.

Path alias: `@/*` → `apps/docs/src/*`. Styling mixes CSS Modules (components) with Tailwind utilities (layout).

## Testing

- Vitest + jsdom + React Testing Library, configured in `apps/docs/vitest.config.mts`, setup in `src/test/setup.ts`.
- Tests live next to the code as `*.test.ts(x)`; import `describe`/`it`/`expect` from `vitest` (no globals).
- `features/posts/posts.test.ts` also checks every file in `content/posts` (kebab-case name, `metadata` export) and that the template exists.
- Async Server Components cannot be unit tested with Vitest; keep logic in plain functions.

## Code style

- TypeScript strict, `type` aliases (not `interface`), named exports (except Next.js route files), kebab-case file and folder names, PascalCase components.
- Double quotes, semicolons, 2-space indent, trailing commas in multiline literals.
- Import types with `type` modifiers.
- Respect `prefers-reduced-motion` and keep `:focus-visible` styles.

## Git workflow

- Never commit directly to `main`. Branch as `feat/…`, `fix/…`, `refactor/…`, `chore/…`, `docs/…` or `post/…`.
- Conventional commit messages (`feat: …`, `post: …`, `refactor: …`, `chore: …`, `docs: …`).
- Open a PR against `main` with `gh pr create`; PRs are merged with a merge commit (`gh pr merge --merge --delete-branch`).

## Known issues / placeholders

- `/privacy` and `/terms` hold minimal legal copy.
