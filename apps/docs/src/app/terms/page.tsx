import type { Metadata } from "next";

import { PageIntro } from "@/shared/components";

export const metadata: Metadata = {
  title: "Términos — Calarys",
  description: "Términos de uso del blog Calarys.",
};

export default function TermsPage() {
  return (
    <PageIntro
      eyebrow="Legal"
      title="Términos"
      description="Las reglas básicas para usar Calarys y el código que aparece en sus notas."
    >
      <h2>Uso del sitio</h2>
      <p>
        Podés leer las notas libremente y copiar los fragmentos de código en
        tus propios proyectos.
      </p>

      <h2>Sin garantía</h2>
      <p>
        El contenido y el código se ofrecen &quot;tal cual&quot;, sin garantía
        de ningún tipo. Probalos en tu propio contexto antes de usarlos.
      </p>

      <h2>Cambios</h2>
      <p>
        Estos términos pueden actualizarse con el proyecto. La versión vigente
        siempre está en esta página.
      </p>

      <h2>Contacto</h2>
      <p>
        Escribí a través del{" "}
        <a href="https://github.com/tizianocarranza/calarys">
          repositorio en GitHub
        </a>
        .
      </p>
    </PageIntro>
  );
}
