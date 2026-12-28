"use client";

import { AcordeonPreguntas } from "@/components/AcordeonPreguntas";
import type { ContactoPregunta } from "@/lib/types";

export function PreguntasFrecuentesProyecto({
  titulo,
  preguntas,
  color_titulo,
  ocultar_en_movil,
  color_borde,
  margin = "mt-52 md:mt-90",
  layout = "project",
}: {
  titulo?: string;
  preguntas: ContactoPregunta[];
  color_boton?: string;
  color_titulo?: string;
  ocultar_en_movil?: boolean;
  color_borde?: string;
  margin?: string;
  layout?: "project" | "home";
}) {
  const heading =
    titulo?.trim() || "¿Tienes alguna duda?";
  const borderColor = color_borde?.trim() || "#383838";
  const labelClass =
    layout === "home"
      ? "m-0 font-poppins text-13 font-light leading-18 text-[#555555]"
      : "m-0 font-poppins text-13 font-light leading-18 text-[#643c2b]";
  const sectionId = layout === "home" ? "home-faq" : "proyecto-faq";
  const headerGap = layout === "home" ? "mt-24 md:mt-24" : "mt-48";

  return (
    <section
      aria-labelledby={sectionId}
      className={`w-full px-16 py-80 md:px-80 md:py-100 ${ocultar_en_movil ? "hidden md:block" : ""} ${margin}`}
    >
      <div className="mx-auto w-full max-w-1440">
        <div className="flex flex-col gap-12">
          <p className={labelClass}>PREGUNTAS FRECUENTES</p>
          <h2
            id={sectionId}
            className="m-0 font-libre-bodoni text-36 font-normal leading-40 text-[#0B0B0B]"
            style={color_titulo ? { color: color_titulo as string } : { color: '#0B0B0B' }}
          >
            {heading}
          </h2>
        </div>
        <div className={`flex w-full flex-col ${headerGap}`}>
          <AcordeonPreguntas preguntas={preguntas} borderColor={borderColor} />
        </div>
      </div>
    </section>
  );
}