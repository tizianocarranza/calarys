# CLAUDE.md

Guidance for Claude Code (and other agents) working in this repository.

## Project overview

Calarys is a pnpm monorepo with two parts:

- **The blog** (main site, `/`): notes on software engineering and interface design, written in English. The copy is professional and impersonal. Posts are MDX, so they can embed code, interactive demos and components from the library.
- **The component library** (`/components`): React components for AI interfaces, each one a deliberate design decision, with a searchable explorer and a live playground per component.

**The writing is the author's.** The point of the blog is that the author learns by explaining. Do not write, rewrite or "improve" post content unless explicitly asked; help with the site, demos, components, review questions and fixes instead.

- `apps/docs` → `@calarys/blog` (Next.js 16.2, React 19.2, App Router): the blog and the library pages. The folder keeps the name `docs` because the Vercel project's root directory points at it.
- `packages/ui` → `@calarys/ui`: the components. **Source-only** package: `main`, `types` and `exports` point at `src/`, there is no build step. Next.js compiles it directly from the workspace.

## Commands

Run from the repo root (pnpm only, never npm/yarn):

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build       # production build
pnpm lint        # ESLint in every package
pnpm typecheck   # tsc --noEmit in every package
pnpm test        # Vitest (jsdom + Testing Library) in every package
```

Before finishing a change, run `pnpm lint`, `pnpm typecheck` and `pnpm test` (and `pnpm build` for routing, rendering or content changes). CI (`.github/workflows/ci.yml`) runs all four on every PR and on pushes to `main`.

## Next.js version warning

@apps/docs/AGENTS.md

Check `apps/docs/node_modules/next/dist/docs/` before relying on Next.js APIs from memory (e.g. route `params` are a `Promise` and must be awaited; MDX setup is in `01-app/02-guides/mdx.md`).

## Architecture

### `packages/ui`

```
src/
├── index.ts                 # export * from "./components" (the light is not exported here)
├── global.d.ts              # *.module.css typings
├── styles/styles.css        # shared tokens (--calarys-*) and finishes, imported by consumers as "@calarys/ui/styles.css"
├── extras/                  # optional add-ons, each with its own subpath export
│   └── light-source/        # LightSource (light + finish) and useLight → "@calarys/ui/light"
└── components/
    ├── index.ts             # barrel: one export * per component
    └── <kebab-name>/
        ├── index.ts         # export * from "./<kebab-name>"
        ├── <kebab-name>.tsx
        └── <kebab-name>.module.css
```

Component conventions (follow them for every new component):

- Start with `"use client"` when using hooks/events.
- Export a named function component (`export function ThinkingIndicator`) and its props type (`export type ThinkingIndicatorProps`).
- Declare defaults in the parameter destructuring.
- Map visual props to **CSS custom properties** passed via an inline `style` object cast `as CSSProperties` (e.g. `"--button-background": backgroundColor`). The CSS Module consumes those variables.
- Express boolean/enum variants with **`data-*` attributes** (`data-size`, `data-shadow`, `data-border`, `data-disabled`) and style them with attribute selectors.
- Pointer-driven effects write CSS variables directly on the DOM node through a ref (`style.setProperty`) instead of React state, to avoid re-renders; throttle with `requestAnimationFrame` when needed and clean up on unmount.
- Use shared tokens from `styles/styles.css` (`--calarys-shadow-component-sm|md|lg`); add new cross-component tokens there with the `--calarys-` prefix.
- Plain CSS Modules only — no Tailwind inside `packages/ui`. Respect `prefers-reduced-motion` and keep focus styles (`:focus-visible`).
- **Light is an optional extra.** Every component must look and work complete on its own, without a `LightSource`; the docs site does not wrap pages in one. Design the plain component first. Light support is opt-in per component, added only when it fits: import `useLight` from `../../extras/light-source` and call `useLight(ref)` on the element that should react (inside a `LightSource` it gets `data-lit` and `--light-*` variables; outside, it does nothing). If you add materials, give each visual part the material its role implies, as `data-calarys-material` (surface → `matte`, touch → `gloss`, structure → `metal`, active → `emission`), let color props fall back to the finish tokens (`var(--prop, var(--calarys-…, plain default))`, no default in the destructuring), and keep every lit/material style under `[data-lit="true"]` or `:global([data-calarys-finish])` so the plain look never changes. Never add an extra to `components/`, the root export or the component registry.

### `apps/docs`

```
apps/docs/src/
├── app/
│   ├── layout.tsx            # fonts (Instrument Sans, Cormorant Garamond), Navbar (with component search), Footer, SmoothScrollProvider
│   ├── page.tsx              # home: hero + PostList of every post
│   ├── blog/[slug]/page.tsx  # one post (generateStaticParams, dynamicParams = false)
│   ├── components/
│   │   ├── page.tsx          # explorer: list + search + category filter
│   │   └── [id]/page.tsx     # Preview / Code / Usage tabs (generateStaticParams, dynamicParams = false)
│   └── privacy/, terms/      # PageIntro pages
├── content/posts/<slug>.mdx  # posts; each exports `metadata` { title, description, date "YYYY-MM-DD", tags? }; _template.mdx is never published
├── features/
│   ├── posts/
│   │   ├── posts.ts          # PostMetadata/Post types, assertPostMetadata, sortPosts, getReadingMinutes, formatPostDate (pure, tested)
│   │   ├── get-posts.ts      # server only: reads the posts folder, imports each .mdx, validates metadata (skips files starting with "_")
│   │   └── components/post-list/ # list of posts on the home page
│   ├── component-docs/       # ComponentTabs (client), ComponentSource, ComponentUsage, getComponentSource (reads packages/ui at build)
│   ├── explorer/             # ComponentExplorer, ExplorerSearch (client), ComponentCard, utils (toExplorerItems, matchesSearch)
│   ├── playground/           # ComponentPlayground (client) + types/playground.ts (defineComponent, control types)
│   └── search/               # CommandPalette (⌘K / Ctrl+K native <dialog>) + useShortcutLabel
├── registry/
│   ├── component-registry.ts # id → definition map, ComponentId type, helpers
│   ├── component-playgrounds.tsx # client: id → lazy (next/dynamic) <name>-playground
│   └── <kebab-name>/         # definition.tsx (+ optional <name>-demo.tsx wrapper) + index.ts
├── mdx-components.tsx        # required by @next/mdx: internal links via next/link, <pre> with data-lenis-prevent-horizontal
└── shared/                   # Navbar, Footer, PageIntro, ComponentShowcase, CodeBlock, SmoothScrollProvider, globals.css, tokens.css
```

Blog:

- A post's slug is its file name. Keep `_template.mdx`: the dynamic post import in `get-posts.ts` needs at least one .mdx file in the folder to compile. `get-posts.ts` is the only place that touches the file system; keep logic in `posts.ts` so it can be unit tested.
- Invalid metadata must fail the build (`assertPostMetadata`), not render a broken page.
- Post body styles live in `app/blog/[slug]/page.module.css` under `.prose`.
- Interactive demos for a post go next to it (e.g. `content/posts/demos/<name>.tsx`, `"use client"` when they use state or effects) and are imported from the MDX file.
- Site copy is in English (`lang="en"`, dates formatted `en-US`).

Library:

Data flow: `component-registry.ts` is the single source of truth. `/components` lists `getComponentDefinitions()`; `/components/[id]` validates the id with `isComponentId`, and renders `ComponentTabs`: **Preview** is `ComponentPlaygroundLoader`, which lazy loads `registry/<id>/<id>-playground.tsx` so each page only ships its own definition; that file renders `ComponentPlayground` with the definition (holds the config state, renders form controls from `definition.controls`, previews via `definition.renderConfig(config)` and shows `definition.generateCodeFromConfig(config)`), **Code** shows the files of `packages/ui/src/components/<id>/` read with `getComponentSource(id)` at build time (`getComponentSource(id, "extras")` reads `src/extras/<id>/`), and **Usage** shows the import, the default example and the `props` table.

`defineComponent<TConfig>()` (in `features/playground/types/playground.ts`) takes `{ id, name, exportName, description, version, category, tags, props, defaultConfig, controls, render, generateCode }` (`props` is the documentation table shown in the Usage tab). Control types: `range` (min/max/step/suffix), `color`, `toggle`, `select` (options). `TConfig` values must be `string | number | boolean`. Categories: `buttons | cards | controls | navigation | text | effects | ai`.

The root layout passes `toExplorerItems(getComponentDefinitions())` to `Navbar`, which renders the `CommandPalette`. Client components must import explorer **types/utils by path** (not the `@/features/explorer` barrel) so the registry is not pulled into the client bundle.

Smooth scrolling uses Lenis (`SmoothScrollProvider`). Lenis recomputes its scroll limit only when a `ResizeObserver` on `<html>` fires, so `<html>` must never get a fixed height (no `h-full` / `height: 100%`). Scrollable areas inside the page (code blocks, tables) need `data-lenis-prevent` (or a directional variant) to scroll natively.

Path alias: `@/*` → `apps/docs/src/*`. Styling mixes CSS Modules (components) with Tailwind utilities (layout).

### Using the library in a post

`@calarys/ui` is a dependency of the blog, so a post imports components like any other module:

```mdx
import { ThinkingIndicator } from "@calarys/ui";

<ThinkingIndicator />
```

The library's tokens (`@calarys/ui/styles.css`) are loaded in the root layout, so components look the same in a post as on `/components`.

## Testing

- Vitest + jsdom + React Testing Library, configured per package (`packages/ui/vitest.config.ts`, `apps/docs/vitest.config.mts`, setup in `src/test/setup.ts`).
- Tests live next to the code as `*.test.ts(x)`; import `describe`/`it`/`expect` from `vitest` (no globals).
- `packages/ui`: test behavior and the prop → CSS variable / `data-*` mapping (jsdom has no layout: `getBoundingClientRect` is all zeros).
- `apps/docs/src/registry/component-registry.test.ts` checks every registry entry (id, controls, generated code, props, source folder), so new components are covered automatically.
- `features/posts/posts.test.ts` also checks every file in `content/posts` (kebab-case name, `metadata` export) and that the template exists.
- Async Server Components cannot be unit tested with Vitest; keep logic in plain functions.

## Adding a new component

1. `packages/ui/src/components/<name>/` (folder name **must equal the registry id** — the Code tab reads it) with `<name>.tsx`, `<name>.module.css`, `index.ts`; add `export * from "./<name>";` to `packages/ui/src/components/index.ts`.
2. `apps/docs/src/registry/<name>/definition.tsx` using `defineComponent<Config>()`; set `exportName`, document every prop in `props`, keep `defaultConfig` in sync with the component defaults and make `generateCode` reproduce every prop.
3. If the preview needs content or a client boundary, add `<name>-demo.tsx` next to the definition (see `thinking-indicator-demo.tsx`).
4. `apps/docs/src/registry/<name>/index.ts` re-exports the definition; register it in `component-registry.ts` (key must equal `id`).
5. Add `apps/docs/src/registry/<name>/<name>-playground.tsx` (`"use client"`, renders `<ComponentPlayground definition={…} />`) and a `dynamic()` entry for it in `component-playgrounds.tsx` (typed `Record<ComponentId, …>`, so a missing entry fails typecheck).
6. Optionally show it in a post (see "Using the library in a post").
7. Document the props in `packages/ui/README.md`, then run `pnpm lint && pnpm typecheck && pnpm test` (add a `<name>.test.tsx` next to the component).

## Code style

- TypeScript strict, `type` aliases (not `interface`), named exports (except Next.js route files), kebab-case file and folder names, PascalCase components.
- Double quotes, semicolons, 2-space indent, trailing commas in multiline literals.
- Import types with `type` modifiers.
- Respect `prefers-reduced-motion` and keep `:focus-visible` styles.
- No new runtime dependencies in `packages/ui` without a strong reason.

## Git workflow

- Never commit directly to `main`. Branch as `feat/…`, `fix/…`, `refactor/…`, `chore/…`, `docs/…` or `post/…`.
- Conventional commit messages (`feat: …`, `feat(ui): …`, `post: …`, `refactor: …`, `chore: …`, `docs: …`).
- Open a PR against `main` with `gh pr create`; PRs are merged with a merge commit (`gh pr merge --merge --delete-branch`).

## Known issues / placeholders

- `/privacy` and `/terms` hold minimal legal copy.
