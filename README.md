# Calarys

> Designed with intention.

Calarys is a small, curated library of React components for AI interfaces, paired with a documentation site where every component can be explored, tuned live and copied as code.

Each component answers one moment of working with an AI (waiting for it to think, approving what it will do, trusting what it says) with a deliberate design decision, and exposes its look and feel through a small set of typed props.

## Components

| Component | Category | Description |
| --- | --- | --- |
| `ThinkingIndicator` | ai | A thousand points that show an AI at work: a knot while it thinks and searches, a crystal while it compares, the first words of the answer when it is done. |

See [`packages/ui/README.md`](packages/ui/README.md) for the full props reference.

### Extras

Optional layers, imported separately so nothing depends on them:

- **Light** (`@calarys/ui/light`): `LightSource` and `useLight`, one pointer-driven light that components can opt into, with optional `onyx` and `ivory` finishes. No current component uses it and the docs site no longer has a page for it.

## Tech stack

- **pnpm workspaces** monorepo (`pnpm@10.24.0`)
- **React 19** + **TypeScript 5** (strict)
- **CSS Modules** + CSS custom properties for component styling
- **Next.js 16** (App Router) for the docs site, with **Tailwind CSS v4** and **Lenis** smooth scrolling

## Repository layout

```
calarys/
├── apps/
│   └── docs/          # @calarys/docs — Next.js site: landing, component explorer, live playground
├── packages/
│   └── ui/            # @calarys/ui — the component library (source-only TypeScript package)
├── package.json       # root scripts
└── pnpm-workspace.yaml
```

## Getting started

Requirements: Node.js 20+ and pnpm 10 (`corepack enable` picks up the pinned version).

```bash
pnpm install
pnpm dev          # start the docs site at http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Runs the docs site in development mode. |
| `pnpm build` | Builds the docs site for production. |
| `pnpm lint` | Lints every workspace package with ESLint. |
| `pnpm typecheck` | Type-checks every workspace package. |
| `pnpm test` | Runs the Vitest suites of every workspace package. |

## Using `@calarys/ui`

The package currently lives inside this workspace and is consumed as source (no build step). Add it as a workspace dependency, import the shared tokens once, then use the components:

```tsx
// app/layout.tsx
import "@calarys/ui/styles.css";
```

```tsx
import { ThinkingIndicator } from "@calarys/ui";

<ThinkingIndicator
  status="searching"
  label="Searching 4 sources"
  answer="CSS first"
  onStop={() => controller.abort()}
/>
```

## Documentation

- [`CONTRIBUTING.md`](CONTRIBUTING.md) — workflow and step-by-step guide for adding a component
- [`packages/ui/README.md`](packages/ui/README.md) — component API reference
- [`apps/docs/README.md`](apps/docs/README.md) — how the docs site, registry and playground work
- [`CLAUDE.md`](CLAUDE.md) — guidance for AI coding agents working in this repo
