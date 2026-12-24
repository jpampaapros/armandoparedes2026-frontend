"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import type { ACFImage, ArmandoDistribucion, ArmandoTarjeta } from "@/lib/types";
import { cn, toArray } from "@/lib/utils";

const MAX_FOTOS: Record<ArmandoDistribucion, number> = {
  texto_izquierda: 3,
  texto_derecha: 3,
  texto_arriba: 4,
  foto_completa: 2,
};

function Foto({ imagen, className, sizes }: { imagen: ACFImage; className?: string; sizes: string }) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={imagen.url!} alt={imagen.alt || ""} fill sizes={sizes} className="object-cover" />
    </div>
  );
}

function Fotos({ fotos, distribucion }: { fotos: ACFImage[]; distribucion: ArmandoDistribucion }) {
  if (fotos.length === 0) return null;

  if (distribucion === "texto_arriba") {
    return (
      <div className="-mx-15 flex shrink-0 gap-8 overflow-x-auto px-15 md:mx-0 md:min-h-0 md:flex-1 md:overflow-visible md:px-0">
        {fotos.map((foto, index) => (
          <Foto
            key={index}
            imagen={foto}
            sizes="(max-width: 767px) 110vw, 50vw"
            className="h-310 w-266 shrink-0 md:h-full md:w-auto md:flex-1"
          />
        ))}
      </div>
    );
  }

  if (distribucion === "foto_completa") {
    return (
      <>
        <Foto
          imagen={fotos[0]}
          sizes="(max-width: 767px) 120vw, 60vw"
          className="-mx-15 h-489 shrink-0 md:absolute md:inset-y-0 md:left-0 md:mx-0 md:h-auto md:w-560"
        />
        {fotos[1] && (
          <Foto
            imagen={fotos[1]}
            sizes="240px"
            className="absolute right-15 top-6 h-100 w-115 md:right-72 md:top-78 md:h-167 md:w-168"
          />
        )}
      </>
    );
  }

  const textoDerecha = distribucion === "texto_derecha";

  return (
    <div
      className={cn(
        "grid shrink-0 gap-11 md:min-h-0 md:grid-rows-2",
        textoDerecha
          ? "grid-cols-1 md:order-first md:w-659 md:grid-cols-[280fr_367fr]"
          : "grid-cols-2 md:w-643 md:grid-cols-[377fr_255fr]",
      )}
    >
      {fotos.map((foto, index) => (
        <Foto
          key={index}
          imagen={foto}
          sizes="(max-width: 767px) 150vw, 60vw"
          className={cn(
            "md:h-auto",
            index === 0 ? "h-477 md:row-span-2" : textoDerecha ? "h-198" : "h-227",
            index === 0 && !textoDerecha && "max-md:col-span-2",
            index === 0 && fotos.length === 1 && "md:col-span-2",
            index === 1 && fotos.length === 2 && "max-md:col-span-full md:row-span-2",
          )}
        />
      ))}
    </div>
  );
}

type FormasPopupProps = {
  tarjetas: ArmandoTarjeta[];
  /** Índice de la tarjeta abierta. */
  actual: number;
  onChange: (index: number) => void;
  onClose: () => void;
};

/** Se monta al abrir. `<dialog>` resuelve el foco, Escape y devolver el foco al botón. */
export function FormasPopup({ tarjetas, actual, onChange, onClose }: FormasPopupProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Layout effect: al desmontar, `close()` debe correr con el <dialog> aún en el DOM
  // para que el navegador devuelva el foco al botón que lo abrió.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  const tarjeta = tarjetas[actual];
  const total = tarjetas.length;
  const mover = (paso: number) => onChange((actual + paso + total) % total);

  const distribucion = tarjeta.distribucion || "texto_izquierda";
  const fotos = toArray(tarjeta.imagenes)
    .filter((imagen) => imagen?.url)
    .slice(0, MAX_FOTOS[distribucion]);
  const numero = String(actual + 1).padStart(2, "0");
  const arriba = distribucion === "texto_arriba";
  const completa = distribucion === "foto_completa" && fotos.length > 0;

  const flecha =
    "flex size-31 cursor-pointer items-center justify-center rounded-4 border-0 bg-[#000] p-0 transition-opacity hover:opacity-80 md:size-33";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="formas-popup-titulo"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (total < 2) return;
        if (event.key === "ArrowRight") mover(1);
        if (event.key === "ArrowLeft") mover(-1);
      }}
      className="m-auto h-[min(calc(715*var(--fx)),calc(100dvh-24*var(--fx)))] max-h-none w-[calc(100%-24*var(--fx))] max-w-none overflow-hidden rounded-5 border-0 p-0 text-[#0b0b0b] backdrop:bg-black/70 md:h-[min(calc(800*var(--fx)),calc(100dvh-48*var(--fx)))] md:w-1268"
    >
      <div
        className="relative flex h-full flex-col transition-colors duration-300"
        style={{ backgroundColor: tarjeta.color_fondo || "#bed15a" }}
      >
        <div
          className={cn(
            "flex shrink-0 items-end justify-between px-15 pb-10 pt-15 md:mx-48 md:mr-72 md:border-0 md:border-b md:border-solid md:border-current/50 md:px-0 md:pb-6 md:pt-23",
            completa && "md:ml-600",
          )}
        >
          <p className="m-0 font-poppins text-13 font-light leading-18">
            N.º {numero}
            {tarjeta.categoria && <>&nbsp; · &nbsp;{tarjeta.categoria}</>}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-31 cursor-pointer items-center justify-center rounded-4 border border-solid border-[#727272] bg-transparent p-0 transition-opacity hover:opacity-70 md:size-30 md:border-0"
          >
            <Image src="/images/armando/cerrar.svg" alt="" width={30} height={30} className="size-22 md:size-30" />
          </button>
        </div>

        <div
          key={actual}
          className={cn(
            "relative flex min-h-0 flex-1 animate-[intro-fade-in_400ms_ease-out] flex-col gap-24 overflow-y-auto px-15 pb-15 motion-reduce:animate-none md:static md:overflow-visible md:pb-0 md:pl-48 md:pr-72 md:pt-12",
            arriba ? "md:gap-20" : "md:flex-row md:justify-between md:gap-40",
            completa && "md:pl-600",
          )}
        >
          <div
            className={cn(
              "shrink-0 md:min-h-0",
              arriba
                ? "md:flex md:items-center md:gap-40"
                : "md:flex md:max-w-440 md:flex-1 md:flex-col md:justify-center md:overflow-y-auto",
              distribucion === "texto_izquierda" && "md:max-w-380",
              completa && "md:max-w-496 md:justify-end md:pb-60",
            )}
          >
            <p
              aria-hidden="true"
              className="m-0 font-libre-bodoni text-94 font-normal leading-113 opacity-20 md:text-100 md:leading-120"
            >
              {numero}
            </p>
            <h2
              id="formas-popup-titulo"
              className={cn(
                "m-0 text-balance font-libre-bodoni text-36 font-bold leading-40 md:text-50 md:leading-58",
                arriba && "md:w-374 md:shrink-0",
              )}
            >
              {tarjeta.titulo}
            </h2>
            <div className={cn("mt-11 md:mt-16", arriba && "md:mt-0 md:max-w-464")}>
              {tarjeta.texto && (
                <div
                  className="font-poppins text-14 font-light leading-20 md:text-15 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
                  dangerouslySetInnerHTML={{ __html: tarjeta.texto }}
                />
              )}
              {tarjeta.frase && (
                <p className="m-0 mt-20 font-libre-bodoni text-22 font-normal leading-27 md:text-24 md:leading-29">
                  {tarjeta.frase}
                </p>
              )}
            </div>
          </div>

          <Fotos fotos={fotos} distribucion={distribucion} />
        </div>

        <div className="relative flex shrink-0 flex-row-reverse items-center justify-between px-19 py-15 md:flex-row md:pb-30 md:pl-48 md:pr-75 md:pt-18">
          {total > 1 && (
            <>
              <div className="flex gap-9 md:gap-8">
                <button type="button" onClick={() => mover(-1)} aria-label="Ver anterior" className={flecha}>
                  <Image src="/images/armando/flecha-anterior.svg" alt="" width={13} height={13} className="size-13" />
                </button>
                <button type="button" onClick={() => mover(1)} aria-label="Ver siguiente" className={flecha}>
                  <Image src="/images/armando/flecha-siguiente.svg" alt="" width={13} height={13} className="size-13" />
                </button>
              </div>
              <div className="flex gap-6" aria-hidden="true">
                {tarjetas.map((_, index) => (
                  <span
                    key={index}
                    className={cn(
                      "block size-8 rounded-full border border-solid border-[#000]",
                      index === actual && "bg-[#000]",
                    )}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
