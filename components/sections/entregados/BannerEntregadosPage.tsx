"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ACFImage } from "@/lib/types";
import { cn } from "@/lib/utils";

type BannerEntregadosPageProps = {
  titulo?: string;
  descripcion?: string;
  imagen?: ACFImage;
  /** Fotos del carrusel de fondo. Sin ellas se muestra solo `imagen`. */
  imagenes?: ACFImage[];
};

/** 1.2s con cada foto quieta + 1.25s de fundido (la duración va también en la clase `animate-`). */
const SLIDE_INTERVAL = 2450;

function BannerFondo({ imagenes }: { imagenes: ACFImage[] }) {
  const [tick, setTick] = useState(0);
  const total = imagenes.length;

  useEffect(() => {
    if (total < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setTick((current) => current + 1), SLIDE_INTERVAL);
    return () => window.clearInterval(id);
  }, [total]);

  const active = tick % total;
  const previous = tick > 0 ? (tick - 1) % total : -1;

  // La foto anterior queda opaca debajo de la que entra: así el fundido no oscurece el fondo.
  return imagenes.map((imagen, index) => (
    <Image
      key={`${imagen.url}-${index}`}
      src={imagen.url ?? ""}
      alt={index === active ? imagen.alt || "" : ""}
      fill
      priority={index === 0}
      sizes="(max-width: 767px) 200vw, 100vw"
      className={cn(
        "object-cover",
        index !== active && index !== previous && "opacity-0",
        index === active && "z-1",
        index === active && previous !== -1 && total > 1 && "animate-[intro-fade-in_1250ms_ease-out]",
      )}
    />
  ));
}

/** Banner exclusivo de /proyectos-entregados. */
export function BannerEntregadosPage({
  titulo,
  descripcion,
  imagen,
  imagenes,
}: BannerEntregadosPageProps) {
  const galeria = (imagenes ?? []).filter((item) => item?.url);
  const fondos = galeria.length > 0 ? galeria : imagen?.url ? [imagen] : [];

  return (
    <section
      data-section="banner-entregados-page"
      className="relative isolate h-600 w-full overflow-hidden bg-near-black md:h-740"
    >
      {fondos.length > 0 && <BannerFondo imagenes={fondos} />}

      <div className="absolute inset-0 z-2 bg-[#000]/35" />

      <div className="relative z-3 mx-auto flex h-full max-w-1440 flex-col items-end justify-end gap-20 px-24 py-48 text-white md:px-56">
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
