# @calarys/ui

The Calarys component library: premium, interaction-focused React components styled with CSS Modules and CSS custom properties.

## Usage

The package is private to this workspace and shipped as TypeScript source (no build step). Peer dependencies: `react` and `react-dom` ^19.

```json
{ "dependencies": { "@calarys/ui": "workspace:*" } }
```

Import the shared tokens once (e.g. in your root layout), then the components:

```tsx
import "@calarys/ui/styles.css";
import { ThinkingIndicator } from "@calarys/ui";
```

All components are client components (`"use client"`).

## Components

### `ThinkingIndicator`

Shows an AI at work. A thousand identical points draw a figure that only moves as a whole: a knot while it thinks and searches (searching loosens it), a crystal while it compares (comparing tightens it), and, when `status` becomes `"done"`, the points travel to write the first words of `answer` (or gather into one point without it). Pulses of light run along the figure and distant points flash in pairs while there is real activity; when nothing changes for 30 s it dims instead of faking progress. The pointer pushes nearby points away with a small ripple. With `prefers-reduced-motion` the figure stays still and changes instantly.

It draws on a `<canvas>`. Light colors are blended additively and look best on dark surfaces; on light surfaces pass dark colors.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `"thinking" \| "searching" \| "comparing" \| "done"` | `"thinking"` | What the AI is doing; each change sends the points to a new figure. |
| `label` | `string` | — | The current step in words, announced politely (`role="status"`). |
| `answer` | `string` | `""` | First words of the answer, written by the points when done. |
| `variant` | `"full" \| "inline"` | `"full"` | `inline` is a 28px figure beside the label, for chats and buttons. |
| `size` | `number` | `320` | Figure size in px (full variant). |
| `color` | `string` | `"#ffd6aa"` | Point color (hex). |
| `accentColor` | `string` | `"#ffaf55"` | Color of points lit by activity (hex). |
| `interactive` | `boolean` | `true` | Pointer ripple on nearby points. |
| `showElapsed` | `boolean` | `true` | Show elapsed seconds after 10 s. |
| `onStop` | `() => void` | — | When set, a stop button appears after 30 s. |
| `stopLabel` | `string` | `"Stop"` | Stop button text. |
| `slowLabel` | `string` | `"Taking longer than usual"` | Note shown after 30 s. |
| `className` | `string` | — | Extra class for the root. |

The root exposes `data-status`, `data-variant`, `aria-busy` and the CSS variables `--thinking-size`, `--thinking-color` and `--thinking-accent`.

## Extras (optional)

Every component above is complete on its own. Extras are optional layers you can add on top; they live in `src/extras/` and are not exported from the package root. No current component opts into the light.

### `LightSource`

```tsx
import { LightSource, useLight } from "@calarys/ui/light";
```

A shared, pointer-driven light. Wrap a section (or your whole app) in it and any component that opts in with `useLight` shades itself from the same light. Outside a `LightSource` components keep their plain look.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` | — | Content to light (required). |
| `color` | `string` | `"#ffffff"` | Light color used for highlights and rims. |
| `intensity` | `number` | `0.6` | Highlight strength (0–1). |
| `reach` | `number` | `480` | Distance in px from a component's edge at which the light fades out. |
| `finish` | `"onyx" \| "ivory"` | — | Curated materials for every component inside (see [Materials](#materials)). Without it the components keep their plain look. |

To light your own components, call `useLight(ref)` on an element. Inside a `LightSource` it sets `data-lit="true"` on it and keeps these CSS variables up to date (one layout read per frame for all lit elements):

| Variable | Value |
| --- | --- |
| `--light-x`, `--light-y` | Light position relative to the element, in px. |
| `--light-nx`, `--light-ny` | Unit vector from the element's center toward the light. |
| `--light-proximity` | `0`–`1`; `1` while the light is over the element, `0` when it is out of reach or off the window. |

The source also sets `--calarys-light-color` and `--calarys-light-intensity` for its subtree.

### Materials

Calarys never asks which material you like: each part of a component has a role, and the role decides its material.

| Role | Material | Parts |
| --- | --- | --- |
| Surface (what you look at) | Matte: wide, soft sheen over a fine grain | Card faces, toggle tracks |
| Touch (what you press or move) | Gloss: clearcoat and a tight highlight | Buttons, toggle thumbs |
| Structure (what frames) | Metal: a 1px ring whose shine faces the light | Card and button edges |
| Active (what is on) | Emission: it gives off light | A toggle that is on |

Each part carries its role's material as `data-calarys-material`. Materials render inside a `LightSource` with a `finish`, which sets their colors:

- `onyx`: matte black, polished graphite, dark steel, a warm LED.
- `ivory`: ivory ceramic, black lacquer, brass, an amber LED.

Colors stay free: a color prop you pass wins over the finish, and the materials still apply on top of it. Color props you leave unset take the finish's colors, and outside a finish they fall back to the defaults listed above.

## Style tokens

Defined in `src/styles/styles.css` (exported as `@calarys/ui/styles.css`):

| Token | Use |
| --- | --- |
| `--calarys-shadow-component-sm` | Small elevation (e.g. toggle track). |
| `--calarys-shadow-component-md` | Medium elevation. |
| `--calarys-shadow-component-lg` | Large elevation (e.g. spotlight card). |

`styles.css` also registers `--light-proximity` with `@property`, so lit components can transition it, and defines `--calarys-grain` plus the finish tokens (`--calarys-surface`, `--calarys-surface-text`, `--calarys-groove`, `--calarys-touch`, `--calarys-touch-text`, `--calarys-handle`, `--calarys-metal`, `--calarys-metal-shine`, `--calarys-emission`, `--calarys-emission-glow`) under `[data-calarys-finish="onyx" | "ivory"]`.

## Scripts

```bash
pnpm --filter @calarys/ui typecheck
pnpm --filter @calarys/ui lint
pnpm --filter @calarys/ui test
```

See [`CONTRIBUTING.md`](../../CONTRIBUTING.md) for how to add a component.
