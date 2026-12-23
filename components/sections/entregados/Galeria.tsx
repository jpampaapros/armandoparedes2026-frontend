"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";

type GaleriaProps = {
  imagenes?: ACFImage[];
};

export function Galeria({ imagenes }: GaleriaProps) {
  const images = (imagenes ?? []).filter((image) => image?.url);
  const hasMultiple = images.length > 1;

  // Sin `stopOnMouseEnter`: la galería ocupa casi toda la pantalla y el cursor
  // encima la dejaría pausada casi siempre.
  const plugins = useMemo(
    () => [
      Autoplay({
        active: hasMultiple,
        delay: 4000,
        stopOnInteraction: false,
        breakpoints: {
          "(prefers-reduced-motion: reduce)": { active: false },
        },
      }),
    ],
    [hasMultiple],
  );

  if (images.length === 0) return null;

  return (
    <section
      data-section="galeria"
      className="relative h-552 w-full bg-white py-12 md:h-824"
    >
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
    </section>
  );
}
