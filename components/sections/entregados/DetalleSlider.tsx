"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";

/** Mismos tiempos que el banner de /proyectos-entregados. */
const SLIDE_DELAY = 4000;
const FADE_DURATION = 35;

export function DetalleSlider({ imagenes }: { imagenes: ACFImage[] }) {
  const hasMultiple = imagenes.length > 1;

  const plugins = useMemo(
    () =>
      hasMultiple
        ? [
            Fade(),
            Autoplay({
              delay: SLIDE_DELAY,
              stopOnInteraction: false,
              breakpoints: {
                "(prefers-reduced-motion: reduce)": { active: false },
              },
            }),
          ]
        : [],
    [hasMultiple],
  );

  return (
    <EmblaSlider
      slides={imagenes}
      className="absolute inset-0 isolate"
      slideClassName="mix-blend-plus-lighter"
      gap={0}
      effect="fade"
      duration={FADE_DURATION}
      loop={hasMultiple}
      draggable={hasMultiple}
      plugins={plugins}
      showArrows={false}
      showBullets={hasMultiple}
      bulletsContainerClassName="bottom-19 gap-11 md:bottom-20 md:gap-12"
      bulletClassName="h-4 cursor-pointer rounded-[calc(2*var(--fx))] border-0 p-0"
      bulletActiveClassName="w-53 md:w-56"
      bulletInactiveClassName="w-53 md:w-56"
      renderSlide={(imagen, index) => (
        <div className="relative h-full w-full">
          <Image
            src={imagen.url ?? ""}
            alt={imagen.alt || ""}
            fill
            priority={index === 0}
            // Las fotos son apaisadas y el marco vertical: `cover` las pinta
            // bastante más anchas que su columna.
            sizes="(max-width: 767px) 150vw, 100vw"
            className="object-cover"
          />
        </div>
      )}
    />
  );
}
