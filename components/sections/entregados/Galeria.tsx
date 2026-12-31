"use client";

import { useMemo, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import Autoplay, { type AutoplayOptionsType } from "embla-carousel-autoplay";
import { EmblaScrollBar } from "@/components/EmblaScrollBar";
import { EmblaSlider } from "@/components/EmblaSlider";
import { ImagenAcf } from "@/components/ImagenAcf";
import type { ACFImage, EntregadoFoto } from "@/lib/types";

type GaleriaProps = {
  fotos: EntregadoFoto[];
};

// Sin `stopOnMouseEnter`: la galería ocupa casi toda la pantalla y el cursor
// encima la dejaría pausada casi siempre.
const AUTOPLAY: AutoplayOptionsType = {
  delay: 4000,
  stopOnInteraction: false,
  breakpoints: {
    "(prefers-reduced-motion: reduce)": { active: false },
  },
};

/** Carrusel con texto por foto y barra de desplazamiento. En móvil, medidas del frame de 440 de Figma pasadas a la base de 414. */
export function Galeria({ fotos }: GaleriaProps) {
  const slides = fotos.filter((foto): foto is EntregadoFoto & { imagen: ACFImage } => Boolean(foto.imagen && foto.imagen.url));
  const hasMultiple = slides.length > 1;
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);

  const plugins = useMemo(
    () => [Autoplay({ ...AUTOPLAY, active: hasMultiple })],
    [hasMultiple],
  );

  if (slides.length === 0) return null;

  return (
    <section
      data-section="galeria"
      className="flex w-full flex-col gap-30 bg-[#f9f9f9] pb-38 pt-35 md:gap-48 md:bg-white md:pb-50 md:pt-12"
    >
      {/* El margen va dentro de cada slide para que las fotos no se corten al deslizar. */}
      <EmblaSlider
        slides={slides}
        slideClassName={
          hasMultiple
            ? "basis-359! pl-11 last:basis-370! last:pr-11 md:basis-[83.2%]! md:pl-12 md:last:basis-[calc(83.2%+12*var(--fx))]! md:last:pr-12"
            : "px-11 md:px-12"
        }
        gap={0}
        roundSlidesOnDesktop={false}
        loop={false}
        draggable={hasMultiple}
        plugins={plugins}
        showArrows={false}
        onApiReady={setEmblaApi}
        renderSlide={({ imagen, ...foto }) => {
          const titulo = foto.titulo?.trim();
          const descripcion = foto.descripcion?.trim();

          return (
            <div className="flex flex-col gap-24 md:gap-26">
              <div className="relative h-395 w-full md:h-800">
                <ImagenAcf
                  imagen={imagen}
                  alt={imagen.alt || titulo || ""}
                  grande
                  // Las fotos son apaisadas y en móvil el marco es casi cuadrado.
                  sizes={`(max-width: 767px) 145vw, ${hasMultiple ? "84vw" : "100vw"}`}
                />
              </div>
              {(titulo || descripcion) && (
                <div className="flex max-w-287 flex-col gap-17 md:max-w-305 md:gap-18">
                  {titulo && (
                    <h2 className="m-0 font-libre-bodoni text-24 font-normal leading-26 text-[#000] md:text-36 md:leading-40">
                      {titulo}
                    </h2>
                  )}
                  {descripcion && (
                    <p className="m-0 font-poppins text-14 font-light leading-19 text-[#868686] md:text-17 md:leading-22">
                      {descripcion}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        }}
      />
      {hasMultiple && (
        <div className="px-11 md:px-12">
          <EmblaScrollBar
            api={emblaApi}
            className="h-6 w-full rounded-full bg-[#eeeeee]"
            thumbClassName="rounded-full bg-[#e0e0e0]"
          />
        </div>
      )}
    </section>
  );
}
