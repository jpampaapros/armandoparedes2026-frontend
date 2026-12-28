"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilters, useProjectFilters } from "@/components/ProjectFilters";
import type { Project } from "@/lib/types";

type ProyectosListaProps = {
  titulo?: string;
  pretitulo?: string;
  proyectos: Project[];
  /** Reemplaza las clases del `<section>` (p. ej. fondo blanco en plantilla blog). */
  sectionClassName?: string;
};

const LISTING_FILTER_STYLES = {
  className: "w-full min-w-0 md:w-220",
  buttonClassName:
    "border-[#c1c1c1] px-10 py-4 text-15 font-light leading-20 text-[#555] md:py-4",
  optionClassName: "gap-12 text-14 text-[#555]",
  checkboxClassName: "h-24 w-24 border-[#c1c1c1]",
};

export function ProyectosLista({
  titulo,
  pretitulo,
  proyectos,
  sectionClassName,
}: ProyectosListaProps) {
  const { filtered, filters } = useProjectFilters(proyectos);

  return (
    <section
      data-section="proyectos_en_venta"
      className={
        sectionClassName ??
        "w-full bg-[#f9f9f9] px-16 pb-80 pt-48 md:px-12 md:pb-12 md:pt-120"
      }
    >
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-48">
        <header className="flex flex-col gap-20 px-0 md:px-12">
          <div className="flex flex-col gap-16 md:gap-12">
            {pretitulo ? (
              <p className="m-0 font-poppins text-13 font-light leading-18 text-[#555555]">
                {pretitulo}
              </p>
            ) : null}
            {titulo ? (
              <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-58 text-[#0b0b0b] md:text-70 md:leading-76">
                {titulo}
              </h2>
            ) : null}
          </div>
          <ProjectFilters
            filters={filters}
            className="flex flex-wrap content-center items-center gap-12 max-md:[&>*:first-child]:w-full max-md:[&>*:not(:first-child)]:w-[calc(50%-6px)] md:flex md:flex-row md:flex-nowrap md:gap-12"
            styles={LISTING_FILTER_STYLES}
          />
        </header>

        {filtered.length === 0 ? (
          <p className="px-0 text-center font-poppins text-16 text-text-muted md:px-12">
            No hay proyectos que coincidan con los filtros.
          </p>
        ) : (
          <div className="grid grid-cols-1 justify-items-stretch gap-16 px-0 md:grid-cols-2 md:gap-11 md:px-12">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} saleListing />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}