"use client";

import { useState } from "react";
import { AcordeonPreguntas } from "@/components/AcordeonPreguntas";
import { BotonOpcion } from "@/components/sections/contacto/BotonOpcion";
import type { ContactoFaqGrupo } from "@/lib/types";
import { toArray } from "@/lib/utils";

export function PreguntasFrecuentes({ etiqueta, titulo, grupos }: { etiqueta?: string; titulo?: string; grupos: ContactoFaqGrupo[] }) {
  const [activo, setActivo] = useState(0);
  const grupo = grupos[Math.min(activo, grupos.length - 1)];
  const etiquetaVisible = etiqueta?.trim() || "Preguntas frecuentes";
  // Si WordPress trae el mismo texto en la etiqueta y en el título, no se repite.
  const tituloPropio = titulo?.trim();
  const heading = tituloPropio && tituloPropio.toLowerCase() !== etiquetaVisible.toLowerCase() ? tituloPropio : "¿Tienes alguna duda?";

  return (
    <section aria-labelledby="postventa-faq">
      <p className="m-0 font-poppins text-13 font-light uppercase leading-18 text-[#643c2b]">{etiquetaVisible}</p>
      {/* El margen de scroll deja libre la cabecera de pestañas, que queda fija en desktop. */}
      <h2 id="postventa-faq" className="m-0 mt-12 scroll-mt-100 font-libre-bodoni text-26 font-normal leading-29 md:text-36 md:leading-40 text-[#0b0b0b] md:scroll-mt-220">
        {heading}
      </h2>

      <div aria-label="Categorías" role="group" className="mt-16 flex flex-wrap gap-6">
        {grupos.map((g, index) => (
          <BotonOpcion key={`${g.categoria}-${index}`} activo={index === activo} color="#f2b149" aria-pressed={index === activo} onClick={() => setActivo(index)}>
            {g.categoria}
          </BotonOpcion>
        ))}
      </div>

      <div key={activo} className="mt-49 flex flex-col">
        <AcordeonPreguntas preguntas={toArray(grupo.preguntas)} lineaFinal={false} preguntaClass="text-15 leading-20 md:text-17 md:leading-22" />
      </div>
    </section>
  );
}
