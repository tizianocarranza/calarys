# Contributing

Calarys is a blog, so its posts are written by its author. Fixes are welcome: typos, mistakes in a post's code, accessibility issues, site bugs and changes to the component library (`packages/ui`).

## Workflow

1. Branch from `main`: `fix/…`, `feat/…`, `docs/…`, `chore/…`, or `post/…` for a new post.
2. Before opening a PR, run:

   ```bash
   pnpm lint && pnpm typecheck && pnpm test && pnpm build
   ```

3. Use conventional commits (`fix: …`, `feat: …`, `post: …`) and open the PR against `main`. CI runs the same four commands.

To add a post, follow "Writing a post" in the [README](README.md). To add a component, follow "Adding a new component" in [CLAUDE.md](CLAUDE.md#adding-a-new-component).
