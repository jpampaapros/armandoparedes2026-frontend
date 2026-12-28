import Image from "next/image";
import { PostventaForm } from "@/components/forms/PostventaForm";
import type { ContactoFaqGrupo, ContactoFormularioSection } from "@/lib/types";
import { toArray } from "@/lib/utils";
import { PreguntasFrecuentes } from "./PreguntasFrecuentes";

type PostventaProps = Omit<NonNullable<ContactoFormularioSection["postventa"]>, "titulo"> & {
  preguntas?: { titulo?: string; grupos: ContactoFaqGrupo[] };
  /** Nombres de los proyectos (en venta y entregados) entre los que elige el propietario. */
  proyectos: string[];
};

export function Postventa({ titulo_secundario, subtitulo_secundario, formulario_id, preguntas, proyectos }: PostventaProps) {
  const grupos = (preguntas?.grupos ?? []).filter((grupo) => toArray(grupo.preguntas).length > 0);

  return (
    <div className="flex flex-col gap-49">
      {grupos.length > 0 && <PreguntasFrecuentes titulo={preguntas?.titulo} grupos={grupos} />}
      <Image unoptimized src="/images/contacto/casa.webp" alt="" width={99} height={100} className="h-100 w-99" />
      <PostventaForm
        titulo={titulo_secundario || undefined}
        subtitulo={subtitulo_secundario || undefined}
        formularioId={formulario_id}
        proyectos={proyectos}
      />
    </div>
  );
}
