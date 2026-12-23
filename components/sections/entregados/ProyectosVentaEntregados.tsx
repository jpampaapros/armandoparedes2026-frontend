"use client";

import { useState } from "react";
import Image from "next/image";
import type { EmblaCarouselType } from "embla-carousel";
import { EmblaScrollBar } from "@/components/EmblaScrollBar";
import { EmblaSlider } from "@/components/EmblaSlider";
import { ChevronDown } from "@/components/icons/ChevronDown";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilters, useProjectFilters } from "@/components/ProjectFilters";
import { ProyectoVentaCard } from "@/components/sections/entregados/ProyectoVentaCard";
import type { Project } from "@/lib/types";

type ProyectosVentaEntregadosProps = {
  /** Texto pequeño que va encima del título. */
  subtitulo?: string;
  titulo?: string;
  proyectos: Project[];
};

/**
 * "Proyectos en venta" de la interna de entregados. En desktop usa tarjetas cuadradas con barra
 * de desplazamiento; en móvil mantiene la lista de tarjetas de `ProyectosVenta`.
 */
export function ProyectosVentaEntregados({
  subtitulo,
  titulo,
  proyectos,
}: ProyectosVentaEntregadosProps) {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);
  const { filtered, filters } = useProjectFilters(proyectos);

  return (
    <section className="w-full overflow-x-clip bg-white px-15 py-52 md:px-0 md:py-50">
      <div className="mx-auto max-w-1440 md:px-72">
        {subtitulo && (
          <p className="m-0 mb-12 hidden font-poppins text-13 font-light uppercase leading-18 text-[#555555] md:block">
            {subtitulo}
          </p>
        )}
        <div className="mb-40 flex flex-col gap-24 md:mb-24 md:gap-20">
          {titulo && (
            <h2 className="my-0 text-left font-libre-bodoni text-38 font-bold leading-[1.1] text-[#0B0B0B] md:text-50 md:leading-58">
              {titulo}
            </h2>
          )}
          <ProjectFilters
            filters={filters}
            className="grid grid-cols-2 gap-16 max-md:[&>:first-child]:col-span-2 md:flex md:flex-row md:gap-12"
            styles={{
              className: "w-full md:w-220",
              buttonClassName:
                "h-40 pl-7 text-16 font-extralight text-warm-gray border-text md:h-auto md:px-10 md:py-4 md:text-15 md:font-light md:leading-20 md:text-[#555555] md:border-[#c1c1c1]",
              icon: (
                <>
                  <ChevronDown className="h-24 w-24 md:hidden" />
                  <Image src="/icons/dropdown.svg" alt="" width={24} height={24} className="hidden h-24 w-24 md:block" />
                </>
              ),
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-poppins text-16 text-warm-gray">
            No hay proyectos que coincidan con los filtros.
          </p>
        ) : (
          <>
            <div className="flex flex-col items-center gap-14 md:hidden">
              {filtered.map((project) => (
                <ProjectCard key={project.id} project={project} mobileDescriptionSemibold saleCarousel />
              ))}
            </div>
            <div className="hidden md:block">
              {/* Las tarjetas llegan hasta el borde derecho de la pantalla; la barra respeta el margen. */}
              <div className="w-[calc(50vw+50%)]">
                <EmblaSlider
                  slides={filtered}
                  slideClassName="basis-571! pr-11 last:basis-560! last:pr-0"
                  loop={false}
                  showArrows={false}
                  onApiReady={setEmblaApi}
                  renderSlide={(project) => <ProyectoVentaCard project={project} />}
                />
              </div>
              <EmblaScrollBar
                api={emblaApi}
                className="mt-24 h-6 w-full rounded-full bg-[#eeeeee]"
                thumbClassName="rounded-full bg-[#e0e0e0]"
              />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
