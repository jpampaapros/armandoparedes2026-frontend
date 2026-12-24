"use client";

import { useMemo } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";

type BannerEntregadosPageProps = {
  titulo?: string;
  descripcion?: string;
  /** Fotos de fondo: con más de una rotan con fundido. */
  imagenes?: ACFImage[];
};

/** Ritmo de Figma: 1.2s de pausa + 1.25s de fundido (el temporizador corre desde que empieza el fundido). */
const SLIDE_DELAY = 2450;
/** Duración de Embla (sin unidad): con el plugin Fade, 35 equivale a ~1.25s. */
const FADE_DURATION = 35;

/** Banner exclusivo de /proyectos-entregados. */
export function BannerEntregadosPage({
  titulo,
  descripcion,
  imagenes,
}: BannerEntregadosPageProps) {
  const fondos = (imagenes ?? []).filter((imagen) => imagen?.url);
  const hasMultiple = fondos.length > 1;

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
    <section
      data-section="banner-entregados-page"
      className="relative isolate h-600 w-full overflow-hidden bg-near-black md:h-740"
    >
      {/* `plus-lighter` suma las dos fotos durante el fundido; sin él se
          transparentaría el fondo oscuro a mitad del cambio. */}
      {fondos.length > 0 && (
        <EmblaSlider
          slides={fondos}
          className="absolute inset-0 isolate"
          slideClassName="mix-blend-plus-lighter"
          effect="fade"
          duration={FADE_DURATION}
          loop={hasMultiple}
          draggable={hasMultiple}
          plugins={plugins}
          showArrows={false}
          showBullets={false}
          renderSlide={(imagen, index) => (
            <div className="relative h-full w-full">
              <Image
                src={imagen.url ?? ""}
                alt={imagen.alt || ""}
                fill
                priority={index === 0}
                sizes="(max-width: 767px) 200vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        />
      )}

      {/* La capa y el texto dejan pasar el arrastre hacia el slider. */}
      <div className="pointer-events-none absolute inset-0 bg-[#000]/35" />

      <div className="pointer-events-none relative mx-auto flex h-full max-w-1440 flex-col items-end justify-end gap-20 px-24 py-48 text-white md:px-56 md:*:pointer-events-auto [&_a]:pointer-events-auto">
        {titulo && (
          <h1
            className="m-0 w-full font-libre-bodoni text-50 font-bold leading-56 text-white md:w-524 md:text-70 md:leading-76 [&_p]:m-0 [&_p]:font-bold"
            dangerouslySetInnerHTML={{ __html: titulo }}
          />
        )}
        {descripcion && (
          <div
            className="w-full font-poppins text-15 font-light leading-21 text-white md:w-524 md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light"
            dangerouslySetInnerHTML={{ __html: descripcion }}
          />
        )}
      </div>
    </section>
  );
}
