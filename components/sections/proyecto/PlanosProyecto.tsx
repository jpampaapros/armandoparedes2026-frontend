"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import Viewer from "viewerjs";
import { SmartLink } from "@/components/SmartLink";
import "viewerjs/dist/viewer.css";
import { useCf7Submit, type Cf7FormValues } from "@/hooks/useCf7Submit";
import type { ACFLink, ProjectDormitorio } from "@/lib/types";
import { toArray } from "@/lib/utils";

type PlanosProyectoProps = {
  titulo?: string;
  dormitorios?: ProjectDormitorio[];
  boton_mas_planos?: ACFLink;
  texto_adicional?: string;
  leyenda?: { etiqueta?: string; valor?: string }[];
  color_botones?: string;
  color_boton_quiero_este_depa?: string;
  color_titulo?: string;
  ocultar_en_movil?: boolean;
};

const FICHA_ICON_SPRITE = "/icons/ficha-iconos.webp";

function PlanoDormitorioIcon() {
  const mask = `url(${FICHA_ICON_SPRITE}) 0 0 / 100% 100% no-repeat`;
  return (
    <span aria-hidden className="relative block size-44 shrink-0 overflow-hidden text-[#0b0b0b]">
      <span
        className="absolute bg-current"
        style={{
          left: "-112.65%",
          top: "-109.69%",
          width: "216.95%",
          height: "216.95%",
          mask,
          WebkitMask: mask,
        }}
      />
    </span>
  );
}

function FiltroPill({
  active,
  onClick,
  children,
  activeColor,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  activeColor?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 cursor-pointer rounded-4 px-14 py-8 font-poppins text-13 font-light leading-18 transition-colors ${
        active
          ? "border border-transparent text-white"
          : "border border-[#727272] bg-transparent text-[#0b0b0b]"
      }`}
      style={
        active
          ? { backgroundColor: activeColor?.trim() || "#0b0b0b" }
          : undefined
      }
    >
      {children}
    </button>
  );
}

const ETIQUETAS_VISOR: Record<string, string> = {
  "viewer-zoom-in": "Acercar",
  "viewer-zoom-out": "Alejar",
  "viewer-one-to-one": "Tamaño real",
  "viewer-reset": "Restablecer",
  "viewer-button": "Cerrar",
};

/** Abre el plano a tamaño real para poder acercarlo, alejarlo y moverlo. */
function abrirPlano(url: string, alt: string, visorActual: { current: Viewer | null }) {
  visorActual.current?.destroy();
  const imagen = document.createElement("img");
  imagen.src = url;
  imagen.alt = alt;
  const visor = new Viewer(imagen, {
    navbar: false,
    title: false,
    toolbar: {
      zoomIn: 1,
      zoomOut: 1,
      oneToOne: 1,
      reset: 1,
      prev: 0,
      play: 0,
      next: 0,
      rotateLeft: 0,
      rotateRight: 0,
      flipHorizontal: 0,
      flipVertical: 0,
    },
    shown() {
      const raiz = document.querySelector(".viewer-container");
      if (!raiz) return;
      for (const [clase, etiqueta] of Object.entries(ETIQUETAS_VISOR)) {
        const control = raiz.querySelector(`.${clase}`);
        control?.setAttribute("aria-label", etiqueta);
        control?.removeAttribute("aria-hidden");
      }
    },
    hidden() {
      visor.destroy();
      if (visorActual.current === visor) visorActual.current = null;
    },
  });
  visorActual.current = visor;
  visor.show();
}

export function PlanosProyecto({
  titulo,
  dormitorios = [],
  boton_mas_planos,
  texto_adicional,
  color_botones,
  color_boton_quiero_este_depa,
  color_titulo,
  ocultar_en_movil = false,
}: PlanosProyectoProps) {
  const [activeDorm, setActiveDorm] = useState(0);
  const [activeTipo, setActiveTipo] = useState(0);
  const visorRef = useRef<Viewer | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTipologia, setModalTipologia] = useState("");
  const { register, handleSubmit, reset } = useForm<Cf7FormValues>();
  const { submit, isPending, status } = useCf7Submit("4");

  const dormitorio = dormitorios[activeDorm];
  const tipologias = toArray(dormitorio?.tipologias);
  const tipologia = tipologias[activeTipo] ?? tipologias[0];
  const filterActiveColor = color_botones?.trim() || "#0b0b0b";
  const primaryCtaColor = color_boton_quiero_este_depa?.trim() || "#0b0b0b";

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => {
      window.removeEventListener("keydown", onEsc);
      visorRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (modalOpen) {
      reset({
        nombre: "",
        email: "",
        asunto: `Interés en ${modalTipologia}`,
        mensaje: `Me interesa el departamento ${modalTipologia}`,
      });
    }
  }, [modalOpen, modalTipologia, reset]);

  const openModal = (nombre?: string) => {
    setModalTipologia(nombre || "");
    setModalOpen(true);
  };

  const onSubmit = async (values: Cf7FormValues) => {
    const ok = await submit(values);
    if (ok) reset();
  };

  return (
    <section
      data-layout="planos"
      className={`w-full bg-[#f9f9f9] ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <div className="mx-auto flex max-w-1440 flex-col gap-24 px-16 py-80 md:px-72 md:pb-100 md:pt-100">
        <div className="flex flex-col gap-12 border-b border-[#868686] pb-24 md:flex-row md:items-end md:justify-between md:gap-32">
          <h2
            className="m-0 font-libre-bodoni text-70 font-bold leading-76 text-[#0b0b0b] md:text-50 md:leading-58"
            style={color_titulo?.trim() ? { color: color_titulo.trim() } : undefined}
          >
            {titulo?.trim() || "Planos"}
          </h2>

          {(dormitorios.length > 0 || tipologias.length > 0) && (
            <div className="flex flex-wrap content-center items-start gap-x-24 gap-y-16 md:flex-nowrap md:items-start md:gap-56">
              {dormitorios.length > 0 && (
                <div className="flex min-w-0 flex-col gap-8">
                  <p className="m-0 font-poppins text-15 font-light leading-20 text-[#555]">
                    Dormitorios:
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {dormitorios.map((d, i) => (
                      <FiltroPill
                        key={i}
                        active={i === activeDorm}
                        activeColor={filterActiveColor}
                        onClick={() => {
                          setActiveDorm(i);
                          setActiveTipo(0);
                        }}
                      >
                        {d.numero}
                      </FiltroPill>
                    ))}
                  </div>
                </div>
              )}

              {tipologias.length > 0 && (
                <div className="flex min-w-0 flex-col gap-8 md:w-213">
                  <p className="m-0 font-poppins text-15 font-light leading-20 text-[#555]">
                    Metraje
                    <span className="hidden md:inline">:</span>
                  </p>
                  <div className="flex flex-wrap gap-4">
                    {tipologias.map((t, i) => (
                      <FiltroPill
                        key={i}
                        active={i === activeTipo}
                        activeColor={filterActiveColor}
                        onClick={() => setActiveTipo(i)}
                      >
                        {t.titulo || t.nombre}
                      </FiltroPill>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {tipologia && (
          <div className="bg-[#eee] p-16 md:bg-transparent md:p-0">
            <div className="flex flex-col gap-24 md:min-h-652 md:flex-row md:items-stretch md:bg-[#eee] md:gap-0">
              <div className="relative h-358 w-full shrink-0 overflow-hidden rounded-3 bg-white mix-blend-multiply md:h-652 md:w-[743px] md:rounded-none">
                {tipologia.imagen?.url ? (
                  <button
                    type="button"
                    aria-label="Ampliar plano"
                    onClick={() =>
                      abrirPlano(
                        tipologia.imagen?.url || "",
                        tipologia.imagen?.alt || tipologia.titulo || tipologia.nombre || "Plano",
                        visorRef,
                      )
                    }
                    className="relative block size-full cursor-zoom-in border-0 bg-transparent p-0"
                  >
                    <Image
                      src={tipologia.imagen.url}
                      alt={tipologia.imagen.alt || tipologia.titulo || tipologia.nombre || "Plano"}
                      fill
                      sizes="(max-width: 768px) 100vw, 743px"
                      className="object-contain object-center opacity-95 md:opacity-90"
                    />
                  </button>
                ) : (
                  <div className="size-full" />
                )}
              </div>

              <div className="flex w-full flex-col gap-27 md:flex-1 md:items-center md:justify-center md:pl-24 md:pr-[calc(8.33%+2px)]">
                <div className="flex w-full flex-col gap-27 md:max-w-306">
                  <div className="flex flex-col gap-8">
                    <h3 className="m-0 font-poppins text-50 font-bold leading-42 text-[#0b0b0b] md:font-gotham">
                      {tipologia.nombre}
                    </h3>
                    {dormitorio?.numero?.trim() && (
                      <p className="m-0 flex items-center gap-8 font-poppins text-17 font-bold leading-22 text-[#0b0b0b]">
                        <PlanoDormitorioIcon />
                        <span>{dormitorio.numero}</span>
                      </p>
                    )}
                  </div>

                  <ul className="m-0 list-none p-0 font-poppins text-15 font-light leading-20 text-[#555]">
                    {tipologia.area_techada && (
                      <li>Área techada: {tipologia.area_techada}</li>
                    )}
                    {tipologia.area_libre && (
                      <li>Área libre: {tipologia.area_libre}</li>
                    )}
                    {tipologia.area_total && (
                      <li>Área total: {tipologia.area_total}</li>
                    )}
                  </ul>

                  {tipologia.descripcion && (
                    <div
                      className="font-poppins text-15 font-light leading-20 text-[#555] [&_p]:m-0 [&_p+p]:mt-8"
                      dangerouslySetInnerHTML={{ __html: tipologia.descripcion }}
                    />
                  )}

                  <div className="flex w-full flex-col gap-12 md:gap-8">
                    <button
                      type="button"
                      onClick={() => openModal(tipologia.nombre)}
                      className="inline-flex w-full cursor-pointer items-center justify-center rounded-4 px-21 py-13 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90"
                      style={{ backgroundColor: primaryCtaColor }}
                    >
                      Quiero este depa
                    </button>
                    {boton_mas_planos?.url && boton_mas_planos.url !== "#" && (
                      <SmartLink
                        link={boton_mas_planos}
                        className="inline-flex w-full items-center justify-center rounded-4 border border-[#727272] bg-transparent px-21 py-13 font-poppins text-17 font-light leading-22 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b] hover:text-white"
                      >
                        {boton_mas_planos.title || "Quiero más planos"}
                      </SmartLink>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {texto_adicional && (
          <div
            className="mt-24 text-center font-poppins text-12 text-[#555] md:text-14 [&_p]:m-0"
            dangerouslySetInnerHTML={{ __html: texto_adicional }}
          />
        )}
      </div>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-24"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-520 bg-white p-24 md:p-40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-24 flex items-center justify-between">
              <h3 className="font-gotham text-24 font-bold text-near-black md:text-32">
                Quiero este departamento
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="font-poppins text-16 text-near-black"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-16">
              <input
                type="hidden"
                {...register("asunto")}
              />
              <input
                type="text"
                placeholder="Nombre"
                required
                className="w-full border border-light-gray px-16 py-12 font-poppins text-14 text-near-black outline-none focus:border-peach"
                {...register("nombre", { required: true })}
              />
              <input
                type="email"
                placeholder="Correo"
                required
                className="w-full border border-light-gray px-16 py-12 font-poppins text-14 text-near-black outline-none focus:border-peach"
                {...register("email", { required: true })}
              />
              <textarea
                placeholder="Mensaje"
                rows={4}
                className="w-full border border-light-gray px-16 py-12 font-poppins text-14 text-near-black outline-none focus:border-peach"
                {...register("mensaje")}
              />
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex h-50 items-center justify-center bg-peach px-24 font-poppins text-14 font-semibold uppercase text-white disabled:opacity-50 md:text-16"
              >
                {isPending ? "Enviando..." : "Enviar"}
              </button>
              {status && (
                <p
                  className={`text-center font-poppins text-14 ${
                    status.ok ? "text-green-700" : "text-red-700"
                  }`}
                >
                  {status.message}
                </p>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
