"use client";

import { useState } from "react";
import Image from "next/image";

type Pieza = { nombre: string; archivo: string; alto: string; relacion: string; alinear?: string };

const TOTAL = 4;

const PIEZAS: Pieza[] = [
  { nombre: "sombrero", archivo: "sombrero", alto: "h-100 md:h-126", relacion: "251.852 / 125.926" },
  { nombre: "lentes", archivo: "lentes", alto: "h-55 md:h-69", relacion: "251.852 / 69.259", alinear: "items-start" },
  { nombre: "bigote", archivo: "bigote", alto: "h-47 md:h-59", relacion: "251.852 / 59.185" },
];

function Selector({ nombre, archivo, alto, relacion, alinear = "items-center" }: Pieza) {
  const [actual, setActual] = useState(0);
  const mover = (paso: number) => setActual((valor) => (valor + paso + TOTAL) % TOTAL);

  const boton =
    "flex size-31 shrink-0 cursor-pointer items-center justify-center rounded-4 border border-solid border-[#727272] bg-transparent p-0 transition-colors hover:bg-black/10 md:size-42 md:rounded-5";

  return (
    <div role="group" aria-label={`Elegir ${nombre}`} className={`flex w-full justify-between ${alinear}`}>
      <button type="button" onClick={() => mover(-1)} aria-label={`Cambiar ${nombre}: anterior`} className={boton}>
        <Image src="/images/armando/chevron-anterior.svg" alt="" width={16} height={16} className="size-13 md:size-16" />
      </button>

      <div className={`overflow-hidden ${alto}`} style={{ aspectRatio: relacion }}>
        <div
          className="flex h-full transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${actual * 100}%)` }}
        >
          {Array.from({ length: TOTAL }, (_, index) => (
            <div key={index} className="relative h-full w-full shrink-0">
              <Image
                src={`/images/armando/${archivo}-${index + 1}.svg`}
                alt={index === actual ? `${nombre} ${index + 1} de ${TOTAL}` : ""}
                fill
              />
            </div>
          ))}
        </div>
      </div>

      <button type="button" onClick={() => mover(1)} aria-label={`Cambiar ${nombre}: siguiente`} className={boton}>
        <Image src="/images/armando/chevron-siguiente.svg" alt="" width={16} height={16} className="size-13 md:size-16" />
      </button>
    </div>
  );
}

type EstiloProps = {
  titulo?: string;
  texto?: string;
  pregunta?: string;
  respuesta?: string;
};

export function Estilo({ titulo, texto, pregunta, respuesta }: EstiloProps) {
  return (
    <section data-section="estilo" className="w-full bg-[#f6d915] text-[#000]">
      <div className="mx-auto flex w-full max-w-1440 flex-col items-center gap-60 px-15 pb-108 pt-108 md:min-h-760 md:flex-row md:justify-between md:py-80 md:pl-80 md:pr-73">
        <div className="flex flex-col gap-17 text-center md:w-629 md:gap-32 md:text-left">
          {titulo && (
            <h2
              className="m-0 font-libre-bodoni text-36 font-bold leading-40 md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {texto && (
            <div
              className="font-poppins text-14 font-light leading-20 md:text-20 md:font-medium md:leading-26 [&_p]:m-0 [&_p]:font-light md:[&_p]:font-medium [&_p+p]:mt-12"
              dangerouslySetInnerHTML={{ __html: texto }}
            />
          )}
        </div>

        <div className="flex w-330 flex-col items-center gap-52 md:w-442">
          <div className="flex w-full flex-col gap-13 md:gap-18">
            {PIEZAS.map((pieza) => (
              <Selector key={pieza.nombre} {...pieza} />
            ))}
          </div>
          {(pregunta || respuesta) && (
            <p className="m-0 text-center font-poppins text-14 font-light leading-20 md:text-15">
              {pregunta && <strong className="block font-bold">{pregunta}</strong>}
              {respuesta}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
