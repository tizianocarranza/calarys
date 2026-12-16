# Calarys

> Aprender en voz alta.

Calarys es un blog personal: notas sobre los conceptos que voy aprendiendo, explicados con mis palabras. Cada nota sale de algo que quise entender de verdad, y puede llevar código o demos interactivas adentro.

Antes era una librería de componentes de React. Ese código quedó en el historial de git.

## Stack

- **Next.js 16** (App Router), **React 19**, **TypeScript 5** (strict)
- **MDX** (`@next/mdx`) para las notas
- **CSS Modules** + **Tailwind CSS v4** (layout), **Lenis** para el scroll suave
- **Vitest** + Testing Library
- **pnpm** (`pnpm@10.24.0`), deploy en Vercel

## Estructura

```
calarys/
├── apps/docs/                 # el blog (paquete @calarys/blog; la carpeta conserva su nombre por Vercel)
│   └── src/
│       ├── app/               # rutas: / (lista de notas), /blog/[slug], /privacy, /terms
│       ├── content/posts/     # una nota por archivo .mdx
│       ├── features/posts/    # metadata, orden, tiempo de lectura, lista de notas
│       ├── shared/            # Navbar, Footer, PageIntro, estilos globales
│       └── mdx-components.tsx # cómo se renderizan los elementos de MDX
└── .github/workflows/ci.yml   # lint, typecheck, test y build en cada PR
```

## Comandos

```bash
pnpm install
pnpm dev         # http://localhost:3000
pnpm build
pnpm lint
pnpm typecheck
pnpm test
```

## Escribir una nota

1. Creá `apps/docs/src/content/posts/<slug>.mdx` (el nombre del archivo, en kebab-case, es la URL: `/blog/<slug>`).
2. Empezá con la metadata:

   ```mdx
   export const metadata = {
     title: "Qué es un CRDT",
     description: "Una frase que diga de qué trata la nota.",
     date: "2026-12-20", // YYYY-MM-DD
     tags: ["sistemas"],
   };
   ```

3. Escribí en Markdown. Para una demo, importá un componente de React y usalo como etiqueta:

   ```mdx
   import { MiDemo } from "./demos/mi-demo";

   <MiDemo />
   ```

La nota aparece sola en la portada, ordenada por fecha. Si a la metadata le falta un campo o la fecha está mal escrita, el build falla con un mensaje que dice qué corregir.
