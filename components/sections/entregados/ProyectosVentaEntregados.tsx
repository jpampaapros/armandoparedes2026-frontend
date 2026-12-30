"use client";

import { useState } from "react";
import Image from "next/image";
import type { EmblaCarouselType } from "embla-carousel";
import { EmblaScrollBar } from "@/components/EmblaScrollBar";
import { EmblaSlider } from "@/components/EmblaSlider";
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
 * "Proyectos en venta" de la interna de entregados: carrusel de tarjetas con barra de
 * desplazamiento. Las medidas de móvil van del frame de 440 de Figma a la base de 414.
 */
export function ProyectosVentaEntregados({
  subtitulo,
  titulo,
  proyectos,
}: ProyectosVentaEntregadosProps) {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);
  const { filtered, filters } = useProjectFilters(proyectos);

  return (
    <section className="w-full overflow-x-clip bg-[#f9f9f9] px-15 pb-75 pt-37 md:bg-white md:px-0 md:py-50">
      <div className="mx-auto max-w-1440 md:px-72">
        {subtitulo && (
          <p className="m-0 mb-15 font-poppins text-12 font-light uppercase leading-17 text-[#555555] md:mb-12 md:text-13 md:leading-18">
            {subtitulo}
          </p>
        )}
        <div className="mb-18 flex flex-col gap-19 md:mb-24 md:gap-20">
          {titulo && (
            <h2 className="my-0 text-left font-libre-bodoni text-36 font-bold leading-40 text-[#0B0B0B] md:text-50 md:leading-58">
              {titulo}
            </h2>
          )}
          <ProjectFilters
            filters={filters}
            className="grid grid-cols-2 gap-11 max-md:[&>:first-child]:col-span-2 md:flex md:flex-row md:gap-12"
            styles={{
              className: "w-full md:w-220",
              buttonClassName:
                "px-9 py-4 text-14 font-light leading-19 text-[#555555] border-[#c1c1c1] md:px-10 md:text-15 md:leading-20",
              icon: <Image src="/icons/dropdown.svg" alt="" width={24} height={24} className="size-23 md:size-24" />,
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="text-center font-poppins text-16 text-warm-gray">
            No hay proyectos que coincidan con los filtros.
          </p>
        ) : (
          <>
            {/* Las tarjetas llegan hasta el borde derecho de la pantalla; la barra respeta el margen.
                En móvil el margen va dentro de cada slide para que no se corten al deslizar. */}
            <div className="max-md:-mx-15 md:w-[calc(50vw+50%)]">
              <EmblaSlider
                slides={filtered}
                slideClassName="basis-352! pl-15 last:basis-367! last:pr-15 md:basis-571! md:pl-0 md:pr-11 md:last:basis-560! md:last:pr-0"
                gap={0}
                roundSlidesOnDesktop={false}
                loop={false}
                showArrows={false}
                onApiReady={setEmblaApi}
                renderSlide={(project) => <ProyectoVentaCard project={project} />}
              />
            </div>
            <EmblaScrollBar
              api={emblaApi}
              className="mt-15 h-6 w-full rounded-full bg-[#eeeeee] md:mt-24"
              thumbClassName="rounded-full bg-[#e0e0e0]"
            />
          </>
        )}
      </div>
    </section>
  );
}
