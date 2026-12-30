"use client";

import { useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { DeliveredCard } from "@/components/DeliveredCard";
import { EmblaSlider } from "@/components/EmblaSlider";
import { ChevronLeft } from "@/components/icons/ChevronLeft";
import { ChevronRight } from "@/components/icons/ChevronRight";
import { SmartLink } from "@/components/SmartLink";
import type { ACFLink, Delivered } from "@/lib/types";

type ProyectosEntregadosProps = {
  texto?: string;
  subtitulo?: string;
  boton?: ACFLink;
  entregados: Delivered[];
  ocultar_en_movil?: boolean;
};

export function ProyectosEntregados({
  texto,
  subtitulo,
  boton,
  entregados,
  ocultar_en_movil = false,
}: ProyectosEntregadosProps) {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);
  const sorted = [...entregados].sort((a, b) => {
    const aYear = a.acf?.ano || "";
    const bYear = b.acf?.ano || "";
    return String(bYear).localeCompare(String(aYear));
  });

  if (sorted.length === 0) return null;

  return (
    <section
      className={`w-full bg-[#f9f9f9] px-15 py-52 md:px-72 md:pb-50 md:pt-100 ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <div className="mx-auto flex max-w-1440 flex-col gap-32 md:gap-48">
        <div className="flex w-full flex-col gap-32">
          <div className="flex flex-col items-start gap-24 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col items-start gap-12">
              {texto && (
                <p className="m-0 font-poppins text-13 font-light uppercase leading-18 text-[#555555]">
                  {texto}
                </p>
              )}
              <h2 className="m-0 font-libre-bodoni text-38 font-normal leading-[1.1] text-[#0B0B0B] md:text-70 md:leading-76">
                {subtitulo ?? "Mira cómo nos quedó"}
              </h2>
            </div>
            {boton && (
              <SmartLink
                link={boton}
                className="inline-flex shrink-0 items-center justify-center rounded-4 bg-[#0B0B0B] px-21 py-13 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90"
              />
            )}
          </div>
          <hr className="m-0 h-px w-full border-0 bg-[#0B0B0B]/15" />
        </div>

        <div className="flex w-full flex-col gap-24">
          <EmblaSlider
            slides={sorted}
            slidesPerView={{ base: 1, md: 2.5 }}
            slideClassName="shrink-0 max-md:basis-382!"
            gap={12}
            align="start"
            loop={false}
            showArrows={false}
            onApiReady={setEmblaApi}
            className="w-full"
            renderSlide={(project, index) => (
              <div className="h-391 w-full md:h-548">
                <DeliveredCard
                  project={project}
                  layout="homeGallery"
                  priority={index < 3}
                />
              </div>
            )}
          />

          {sorted.length > 1 && (
            <div className="flex items-center justify-end gap-8">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Proyecto anterior"
                className="flex h-50 w-50 shrink-0 items-center justify-center rounded-4 border border-[#727272] bg-transparent p-0 text-[#0B0B0B] transition-opacity hover:opacity-80"
              >
                <ChevronLeft className="h-20 w-20" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Siguiente proyecto"
                className="flex h-50 w-50 shrink-0 items-center justify-center rounded-4 border border-[#727272] bg-transparent p-0 text-[#0B0B0B] transition-opacity hover:opacity-80"
              >
                <ChevronRight className="h-20 w-20" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}