"use client";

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
  const answerClass =
    "mt-13 font-poppins text-15 leading-20 text-near-black md:text-16 md:leading-[1.6] [&_p]:font-light [&_p]:m-0 [&_p+p]:mt-12 [&_ul]:mt-12 [&_ul]:list-disc [&_ul]:pl-24 [&_ol]:mt-12 [&_ol]:list-decimal [&_ol]:pl-24 [&_a]:text-peach [&_a]:underline [&_strong]:font-semibold";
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
          {preguntas.map((pregunta, index) => {
            const isLast = index === preguntas.length - 1;
            return (
            <details
              key={`${pregunta.titulo}-${index}`}
              className="group border-0 border-solid py-16"
              style={{
                borderColor,
                borderTopWidth: 1,
                borderTopStyle: "solid",
                borderBottomWidth: isLast ? 1 : 0,
                borderBottomStyle: isLast ? "solid" : undefined,
              }}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-16 text-left font-poppins text-17 font-light leading-22 text-[#383838] [&::-webkit-details-marker]:hidden">
                {pregunta.titulo}
                <span
                  aria-hidden
                  className="shrink-0 font-poppins text-15 font-light leading-20 transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              {pregunta.respuesta ? (
                <div className={answerClass} dangerouslySetInnerHTML={{ __html: pregunta.respuesta }} />
              ) : null}
            </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}