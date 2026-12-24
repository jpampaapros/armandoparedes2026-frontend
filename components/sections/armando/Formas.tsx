"use client";

import { useState } from "react";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import { FormasPopup } from "@/components/sections/armando/FormasPopup";
import type { ArmandoTarjeta } from "@/lib/types";

function Tarjeta({ tarjeta, onOpen }: { tarjeta: ArmandoTarjeta; onOpen: () => void }) {
  const ilustracion = tarjeta.ilustracion || undefined;

  return (
    <article
      className="relative flex h-415 w-full flex-col overflow-hidden rounded-5 p-19 text-[#000] md:h-441 md:p-20"
      style={{ backgroundColor: tarjeta.color_fondo || "#bed15a" }}
    >
      {tarjeta.categoria && (
        <p className="m-0 font-poppins text-12 font-medium leading-17 md:text-13 md:font-bold md:leading-18">
          {tarjeta.categoria}
        </p>
      )}
      <h3 className="m-0 mt-7 max-w-200 font-poppins text-19 font-medium leading-24 md:max-w-none md:text-20 md:font-normal md:leading-26">
        {tarjeta.titulo}
      </h3>
      <div className="relative my-12 min-h-0 flex-1">
        {ilustracion?.url && (
          <Image
            src={ilustracion.url}
            alt={ilustracion.alt || ""}
            fill
            sizes="(max-width: 767px) 60vw, 240px"
            // Funde el fondo blanco del dibujo con el color de la tarjeta.
            className="object-contain mix-blend-multiply md:px-24 md:py-10"
          />
        )}
      </div>
      {/* El ::after extiende el clic a toda la tarjeta. */}
      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        aria-label={`Leer más: ${tarjeta.titulo ?? tarjeta.categoria ?? ""}`}
        className="cursor-pointer self-start rounded-4 border border-solid border-black/40 bg-transparent px-14 py-8 font-poppins text-13 font-light leading-18 text-[#000] transition-colors after:absolute after:inset-0 after:content-[''] hover:bg-black/10"
      >
        Leer más
      </button>
    </article>
  );
}

type FormasProps = {
  titulo?: string;
  texto?: string;
  tarjetas: ArmandoTarjeta[];
};

export function Formas({ titulo, texto, tarjetas }: FormasProps) {
  const [abierta, setAbierta] = useState<number | null>(null);

  if (tarjetas.length === 0) return null;

  return (
    <section data-section="formas" className="w-full overflow-hidden bg-[#f5f8f8] md:bg-white">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-40 px-15 pb-40 pt-53 md:px-72 md:py-120">
        <div className="flex flex-col gap-17 md:gap-18">
          {titulo && (
            <h2
              className="m-0 max-w-743 font-libre-bodoni text-36 font-bold leading-40 text-[#000] md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {texto && (
            <div
              className="font-poppins text-14 font-light leading-20 text-[#555] md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
              dangerouslySetInnerHTML={{ __html: texto }}
            />
          )}
        </div>

        <EmblaSlider
          slides={tarjetas}
          className="h-auto pb-51 md:hidden"
          viewportClassName="overflow-visible"
          slideClassName="basis-299! pr-15 last:basis-284! last:pr-0"
          loop={false}
          showArrows={false}
          showBullets={tarjetas.length > 1}
          bulletsContainerClassName="bottom-0 gap-6"
          bulletClassName="size-9 cursor-pointer rounded-full border border-solid border-[#868686] p-0"
          bulletActiveClassName="w-9 bg-[#868686]"
          bulletInactiveClassName="w-9 bg-transparent"
          renderSlide={(tarjeta, index) => (
            <Tarjeta tarjeta={tarjeta} onOpen={() => setAbierta(index)} />
          )}
        />

        <div className="hidden grid-cols-4 gap-16 md:grid">
          {tarjetas.map((tarjeta, index) => (
            <Tarjeta key={index} tarjeta={tarjeta} onOpen={() => setAbierta(index)} />
          ))}
        </div>
      </div>

      {abierta !== null && (
        <FormasPopup
          tarjetas={tarjetas}
          actual={abierta}
          onChange={setAbierta}
          onClose={() => setAbierta(null)}
        />
      )}
    </section>
  );
}
