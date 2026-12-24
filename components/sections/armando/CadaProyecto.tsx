"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";

/** El prototipo cambia cada 1.2 s; con tanto texto encima hace falta más calma. */
const SLIDE_DELAY = 5000;

type CadaProyectoProps = {
  titulo?: string;
  subtitulo?: string;
  texto?: string;
  imagenes: ACFImage[];
};

export function CadaProyecto({ titulo, subtitulo, texto, imagenes }: CadaProyectoProps) {
  const fotos = imagenes.filter((imagen) => imagen?.url);
  const hasMultiple = fotos.length > 1;

  const plugins = useMemo(
    () =>
      hasMultiple
        ? [
            Fade(),
            Autoplay({
              delay: SLIDE_DELAY,
              stopOnInteraction: false,
              breakpoints: { "(prefers-reduced-motion: reduce)": { active: false } },
            }),
          ]
        : [],
    [hasMultiple],
  );

  return (
    <section
      data-section="cada_proyecto"
      className="relative flex min-h-828 w-full items-center overflow-hidden bg-[#0b0b0b] md:min-h-760"
    >
      {fotos.length > 0 && (
        <EmblaSlider
          slides={fotos}
          className="absolute inset-0"
          effect="fade"
          loop={hasMultiple}
          draggable={hasMultiple}
          plugins={plugins}
          showArrows={false}
          showBullets={hasMultiple}
          bulletsContainerClassName="bottom-90 gap-6 md:bottom-50 md:left-[max(calc(80*var(--fx)),calc(50%-640*var(--fx)))] md:translate-x-0 md:gap-12"
          bulletClassName="size-9 cursor-pointer rounded-full border border-solid border-white p-0 md:h-4 md:w-56 md:rounded-[calc(2*var(--fx))] md:border-0"
          bulletActiveClassName="w-9 bg-white md:w-56"
          bulletInactiveClassName="w-9 bg-transparent md:w-56 md:bg-white/30"
          renderSlide={(imagen) => (
            <div className="relative h-full w-full">
              <Image
                src={imagen.url!}
                alt={imagen.alt || ""}
                fill
                sizes="(max-width: 767px) 150vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
            </div>
          )}
        />
      )}

      <div className="pointer-events-none relative mx-auto w-full max-w-1440 px-15 py-140 text-center text-white md:px-80 md:py-100 md:text-left">
        <div className="mx-auto flex max-w-300 flex-col gap-17 md:mx-0 md:max-w-596 md:gap-32">
          {titulo && (
            <h2
              className="m-0 text-balance font-libre-bodoni text-47 font-bold leading-55 md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {(subtitulo || texto) && (
            <div className="flex flex-col gap-17 md:gap-24">
              {subtitulo && (
                <p className="m-0 font-poppins text-19 font-medium leading-24 md:text-24 md:leading-29">
                  {subtitulo}
                </p>
              )}
              {texto && (
                <div
                  className="font-poppins text-14 font-light leading-20 md:text-15 md:leading-21 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
                  dangerouslySetInnerHTML={{ __html: texto }}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
