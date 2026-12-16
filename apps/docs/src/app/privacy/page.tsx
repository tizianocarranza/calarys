import type { Metadata } from "next";

import { PageIntro } from "@/shared/components";

export const metadata: Metadata = {
  title: "Privacidad — Calarys",
  description: "Cómo maneja Calarys tus datos.",
};

export default function PrivacyPage() {
  return (
    <PageIntro
      eyebrow="Legal"
      title="Privacidad"
      description="Calarys es un blog para leer. No está hecho para juntar datos sobre vos."
    >
      <h2>Qué datos se recopilan</h2>
      <p>
        Calarys no pide datos personales, no usa cuentas y no instala cookies
        de seguimiento ni de publicidad.
      </p>

      <h2>Hosting</h2>
      <p>
        Como cualquier sitio web, el proveedor de hosting puede procesar datos
        técnicos estándar de cada pedido (como la dirección IP y el navegador)
        para servir las páginas y mantener el servicio seguro.
      </p>

      <h2>Cambios</h2>
      <p>
        Esta política puede actualizarse con el proyecto. La versión vigente
        siempre está en esta página.
      </p>
    </PageIntro>
  );
}
