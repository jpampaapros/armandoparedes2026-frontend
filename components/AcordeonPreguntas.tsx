import type { ContactoPregunta } from "@/lib/types";

const answerClass =
  "mt-13 font-poppins text-15 leading-20 text-near-black md:text-16 md:leading-[1.6] [&_p]:font-light [&_p]:m-0 [&_p+p]:mt-12 [&_ul]:mt-12 [&_ul]:list-disc [&_ul]:pl-24 [&_ol]:mt-12 [&_ol]:list-decimal [&_ol]:pl-24 [&_a]:text-peach [&_a]:underline [&_strong]:font-semibold";

type AcordeonPreguntasProps = {
  preguntas: ContactoPregunta[];
  borderColor?: string;
  /** Línea que cierra la lista debajo de la última pregunta. */
  lineaFinal?: boolean;
  /** Tamaño del texto de cada pregunta. */
  preguntaClass?: string;
};

/** Lista de preguntas con líneas, compartida por home, proyectos y contacto. */
export function AcordeonPreguntas({ preguntas, borderColor = "#383838", lineaFinal = true, preguntaClass = "text-17 leading-22" }: AcordeonPreguntasProps) {
  return preguntas.map((pregunta, index) => {
    const conLineaFinal = lineaFinal && index === preguntas.length - 1;
    return (
      <details
        key={`${pregunta.titulo}-${index}`}
        className="group border-0 border-solid py-16"
        style={{
          borderColor,
          borderTopWidth: 1,
          borderTopStyle: "solid",
          borderBottomWidth: conLineaFinal ? 1 : 0,
          borderBottomStyle: conLineaFinal ? "solid" : undefined,
        }}
      >
        <summary className={`flex cursor-pointer list-none items-center justify-between gap-16 text-left font-poppins font-light text-[#383838] [&::-webkit-details-marker]:hidden ${preguntaClass}`}>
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
  });
}
