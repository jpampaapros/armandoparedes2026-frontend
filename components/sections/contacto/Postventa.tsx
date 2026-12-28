import Image from "next/image";
import { PostventaForm } from "@/components/forms/PostventaForm";
import type { ContactoFaqGrupo, ContactoFormularioSection } from "@/lib/types";
import { resolveAcfMediaUrl, toArray } from "@/lib/utils";
import { PreguntasFrecuentes } from "./PreguntasFrecuentes";

type PostventaProps = Omit<NonNullable<ContactoFormularioSection["postventa"]>, "titulo" | "nombre_pestana"> & {
  preguntas?: { etiqueta?: string; titulo?: string; grupos: ContactoFaqGrupo[] };
  /** Nombres de los proyectos (en venta y entregados) entre los que elige el propietario. */
  proyectos: string[];
};

export function Postventa({ titulo_secundario, subtitulo_secundario, imagen, formulario_id, preguntas, proyectos }: PostventaProps) {
  const grupos = (preguntas?.grupos ?? []).filter((grupo) => toArray(grupo.preguntas).length > 0);

  return (
    <div className="flex flex-col gap-49">
      {grupos.length > 0 && <PreguntasFrecuentes etiqueta={preguntas?.etiqueta} titulo={preguntas?.titulo} grupos={grupos} />}
      <Image unoptimized src={resolveAcfMediaUrl(imagen) || "/images/contacto/casa.webp"} alt="" width={99} height={100} className="h-100 w-99 object-contain object-left" />
      <PostventaForm
        titulo={titulo_secundario || undefined}
        subtitulo={subtitulo_secundario || undefined}
        formularioId={formulario_id}
        proyectos={proyectos}
      />
    </div>
  );
}
