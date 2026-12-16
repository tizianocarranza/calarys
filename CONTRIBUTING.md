# Contribuir

Calarys es un blog personal, así que el contenido lo escribe su autor. Igual son bienvenidos los arreglos: erratas, errores en el código de una nota, accesibilidad o bugs del sitio.

## Flujo

1. Creá una rama desde `main`: `fix/…`, `feat/…`, `docs/…`, `chore/…` o `post/…` para una nota nueva.
2. Antes de abrir el PR corré:

   ```bash
   pnpm lint && pnpm typecheck && pnpm test && pnpm build
   ```

3. Usá commits convencionales (`fix: …`, `feat: …`, `post: …`) y abrí el PR contra `main`. La CI corre los mismos cuatro comandos.

Para agregar una nota, seguí la sección "Escribir una nota" del [README](README.md).
