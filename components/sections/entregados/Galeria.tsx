"use client";

import { useMemo, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import Autoplay, { type AutoplayOptionsType } from "embla-carousel-autoplay";
import Image from "next/image";
import { EmblaScrollBar } from "@/components/EmblaScrollBar";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";
import { stripHtml } from "@/lib/utils";

type GaleriaProps = {
  imagenes?: ACFImage[];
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

export function Galeria({ imagenes }: GaleriaProps) {
  const images = (imagenes ?? []).filter((image) => image?.url);

  if (images.length === 0) return null;

  return (
    <section data-section="galeria" className="w-full bg-[#f9f9f9] md:bg-white">
      <GaleriaMobile images={images} />
      <GaleriaDesktop images={images} />
    </section>
  );
}

/** Carrusel con barra de desplazamiento. Medidas del frame de 440 de Figma pasadas a la base de 414. */
function GaleriaMobile({ images }: { images: ACFImage[] }) {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);
  const hasMultiple = images.length > 1;

  const plugins = useMemo(
    () => [Autoplay({ ...AUTOPLAY, active: hasMultiple })],
    [hasMultiple],
  );

  return (
    <div className="flex flex-col gap-30 pb-38 pt-4 md:hidden">
      {/* El margen va dentro de cada slide para que las fotos no se corten al deslizar. */}
      <EmblaSlider
        slides={images}
        slideClassName={
          hasMultiple ? "basis-359! pl-11 last:basis-370! last:pr-11" : "px-11"
        }
        loop={false}
        draggable={hasMultiple}
        plugins={plugins}
        showArrows={false}
        onApiReady={setEmblaApi}
        renderSlide={(image) => {
          const titulo = stripHtml(image.caption);
          const descripcion = stripHtml(image.description);

          return (
            <div className="flex flex-col gap-24">
              <div className="relative h-395 w-full">
                <Image
                  src={image.url!}
                  alt={image.alt || ""}
                  fill
                  // Las fotos son apaisadas y el marco casi cuadrado.
                  sizes="145vw"
                  className="object-cover"
                />
              </div>
              {(titulo || descripcion) && (
                <div className="flex max-w-287 flex-col gap-17">
                  {titulo && (
                    <h2 className="m-0 font-libre-bodoni text-24 font-normal leading-26 text-[#000]">
                      {titulo}
                    </h2>
                  )}
                  {descripcion && (
                    <p className="m-0 font-poppins text-14 font-light leading-19 text-[#868686]">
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
        <div className="px-11">
          <EmblaScrollBar
            api={emblaApi}
            className="h-6 w-full rounded-full bg-[#eeeeee]"
            thumbClassName="rounded-full bg-[#e0e0e0]"
          />
        </div>
      )}
    </div>
  );
}

function GaleriaDesktop({ images }: { images: ACFImage[] }) {
  const hasMultiple = images.length > 1;

  const plugins = useMemo(
    () => [Autoplay({ ...AUTOPLAY, active: hasMultiple })],
    [hasMultiple],
  );

  return (
    <div className="relative hidden h-824 w-full py-12 md:block">
      {/* 1.2 slides por vista: deja asomar la siguiente imagen a la derecha.
          La separación va como padding (no `gap`) para escalar con --fx. */}
      <EmblaSlider
        slides={images}
        slidesPerView={hasMultiple ? 1.2 : 1}
        slideClassName={hasMultiple ? "pl-12" : "px-12"}
        loop={hasMultiple}
        draggable={hasMultiple}
        plugins={plugins}
        showArrows={false}
        showBullets={false}
        renderSlide={(slide) => (
          <div className="relative h-full w-full">
            <Image
              src={slide.url!}
              alt={slide.alt || ""}
              fill
              sizes={hasMultiple ? "84vw" : "100vw"}
              className="object-cover"
            />
          </div>
        )}
      />
    </div>
  );
}
