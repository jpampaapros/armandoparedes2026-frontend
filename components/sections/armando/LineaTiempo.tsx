"use client";

import { useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ArmandoHito } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Alturas de foto del diseño: se alternan para que la línea tenga ritmo. */
const ALTURAS = [
  "h-184 md:h-260",
  "h-265 md:h-375",
  "h-184 md:h-260",
  "h-233 md:h-330",
  "h-184 md:h-260",
  "h-265 md:h-375",
  "h-233 md:h-330",
  "h-184 md:h-260",
];

type Item = ArmandoHito | { mensaje: string };

/** Tramo de la línea que pasa por detrás de cada foto. */
function Tramo({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("absolute left-0 right-0 top-134 h-1 bg-[#394c70] md:top-190", className)} />
  );
}

const PUNTO =
  "before:absolute before:left-0 before:top-1/2 before:size-6 before:-translate-y-1/2 before:rounded-full before:bg-[#394c70] before:content-[''] md:before:size-8";
const PUNTO_FINAL =
  "after:absolute after:right-0 after:top-1/2 after:size-6 after:-translate-y-1/2 after:rounded-full after:bg-[#394c70] after:content-[''] md:after:size-8";

type LineaTiempoProps = {
  titulo?: string;
  hitos: ArmandoHito[];
  mensaje_final?: string;
};

export function LineaTiempo({ titulo, hitos, mensaje_final }: LineaTiempoProps) {
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);

  if (hitos.length === 0) return null;

  const mensaje = mensaje_final?.trim();
  const items: Item[] = mensaje ? [...hitos, { mensaje }] : hitos;

  const flecha =
    "flex size-42 cursor-pointer items-center justify-center rounded-4 border border-solid border-[#727272] bg-transparent p-0 transition-colors hover:bg-black/5";

  return (
    <section data-section="linea_tiempo" className="w-full overflow-hidden bg-white">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-40 pb-56 pl-15 pt-56 md:gap-48 md:py-120 md:pl-75">
        <div className="flex flex-col gap-24 pr-15 md:flex-row md:items-end md:justify-between md:pr-72">
          {titulo && (
            <h2
              className="m-0 font-libre-bodoni text-36 font-bold leading-40 text-[#000] md:max-w-760 md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {items.length > 1 && (
            <div className="hidden shrink-0 gap-8 md:flex">
              <button
                type="button"
                onClick={() => emblaApi?.scrollPrev()}
                aria-label="Años anteriores"
                className={flecha}
              >
                <Image src="/images/armando/chevron-anterior.svg" alt="" width={16} height={16} className="size-16" />
              </button>
              <button
                type="button"
                onClick={() => emblaApi?.scrollNext()}
                aria-label="Años siguientes"
                className={flecha}
              >
                <Image src="/images/armando/chevron-siguiente.svg" alt="" width={16} height={16} className="size-16" />
              </button>
            </div>
          )}
        </div>

        <EmblaSlider<Item>
          slides={items}
          className="h-auto cursor-grab active:cursor-grabbing"
          viewportClassName="overflow-visible"
          slideClassName={cn(
            "basis-225! first:basis-293! md:basis-318! md:first:basis-413!",
            mensaje && "last:basis-384! md:last:basis-600!",
          )}
          loop={false}
          showArrows={false}
          onApiReady={setEmblaApi}
          renderSlide={(item, index) => {
            if ("mensaje" in item) {
              return (
                <div className="relative h-full w-full">
                  <Tramo className={cn("right-auto w-60 md:w-90", PUNTO_FINAL)} />
                  <p className="m-0 pl-80 pt-117 font-libre-bodoni text-30 font-bold leading-34 text-[#0b0b0b] md:pl-120 md:pt-166 md:text-48 md:leading-48">
                    {item.mensaje}
                  </p>
                </div>
              );
            }

            const imagen = item.imagen || undefined;
            const primero = index === 0;
            const ultimo = index === items.length - 1;

            return (
              <div className={cn("relative pr-17 md:pr-24", primero && "pl-68 md:pl-95")}>
                <Tramo className={cn(primero && PUNTO, ultimo && PUNTO_FINAL)} />
                <div className="relative flex flex-col gap-19 md:gap-27">
                  <p className="m-0 font-poppins text-16 font-bold leading-21 text-[#0b0b0b] md:text-22 md:leading-30">
                    {item.ano}
                  </p>
                  <div className={cn("relative w-full bg-light-gray", ALTURAS[index % ALTURAS.length])}>
                    {imagen?.url && (
                      <Image
                        src={imagen.url}
                        alt={imagen.alt || item.lugar || ""}
                        fill
                        sizes="(max-width: 767px) 100vw, 40vw"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="flex flex-col gap-6">
                    {item.lugar && (
                      <p className="m-0 font-poppins text-12 font-bold leading-17 text-[#727272] md:text-13 md:leading-18">
                        {item.lugar}
                      </p>
                    )}
                    {item.titulo && (
                      <h3 className="m-0 font-libre-bodoni text-19 font-bold leading-21 text-[#555] md:text-24 md:leading-29">
                        {item.titulo}
                      </h3>
                    )}
                    {item.texto && (
                      <p className="m-0 font-poppins text-12 font-light leading-17 text-[#727272] md:text-15 md:leading-20">
                        {item.texto}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          }}
        />
      </div>
    </section>
  );
}
