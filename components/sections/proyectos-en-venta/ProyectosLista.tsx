"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilters, useProjectFilters } from "@/components/ProjectFilters";
import type { Project } from "@/lib/types";

type ProyectosListaProps = {
  titulo?: string;
  pretitulo?: string;
  proyectos: Project[];
};

export function ProyectosLista({ titulo, pretitulo, proyectos }: ProyectosListaProps) {

  const { filtered, filters } = useProjectFilters(proyectos);

  return (
    <section data-section="proyectos_en_venta" className="w-full bg-[#f9f9f9] px-15 pb-12 pt-52 md:px-24 md:pt-120 md:pb-12">
      <div className="mx-auto w-full max-w-1440 md:px-60">
        <div className="mb-40 flex flex-col gap-24">
        {pretitulo && (
          <p className="mb-16 font-poppins text-13 font-light uppercase tracking-[0.05em] text-[#555555] md:mb-12">
              {pretitulo}
          </p>
        )}
          {titulo && (
            <h2 className="order-1 font-libre-bodoni text-36 font-semibold leading-[1.1] text-[#0B0B0B] md:order-1 md:text-70">
              {titulo}
            </h2>
          )}
          <ProjectFilters
            filters={filters}
            className="order-2 grid grid-cols-2 gap-16 max-md:[&>:first-child]:col-span-2 md:relative md:order-2 md:flex md:flex-row md:gap-24"
            styles={{
              className: "w-full md:w-205",
              buttonClassName: "px-8 pb-8 pt-0 text-16 font-extralight leading-24 text-text-muted border-text",
              optionClassName: "gap-12 text-14 text-text-muted",
              checkboxClassName: "h-24 w-24 border-text-muted",
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-poppins text-16 text-text-muted">
            No hay proyectos que coincidan con los filtros.
          </p>
        ) : (
          <div className="grid grid-cols-1 justify-items-stretch gap-15 md:grid-cols-2 md:gap-11">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} saleListing />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
