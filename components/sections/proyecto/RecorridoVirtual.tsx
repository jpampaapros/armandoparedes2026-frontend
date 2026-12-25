"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { ProjectRecorridoVirtualMenu } from "@/lib/types";
import { resolveAcfMediaUrl } from "@/lib/utils";

type RecorridoVirtualProps = {
  titulo_seccion?: string;
  subtitulo_seccion?: string;
  titulo_recorrido?: string;
  subtitulo_recorrido?: string;
  menu?: ProjectRecorridoVirtualMenu[];
  ocultar_en_movil?: boolean;
};

type MenuEntry = {
  key: string;
  label: string;
  imageUrl: string;
};

export function RecorridoVirtual({
  titulo_seccion,
  subtitulo_seccion,
  titulo_recorrido,
  subtitulo_recorrido,
  menu = [],
  ocultar_en_movil = false,
}: RecorridoVirtualProps) {
  const entries = useMemo(() => {
    const list: MenuEntry[] = [];
    menu.forEach((item, index) => {
      const label = item.opcion?.trim();
      const imageUrl = resolveAcfMediaUrl(item.imagen);
      if (!label || !imageUrl) return;
      list.push({ key: `${label}-${index}`, label, imageUrl });
    });
    return list;
  }, [menu]);

  const [activeIndex, setActiveIndex] = useState(0);

  if (entries.length === 0) return null;

  const safeIndex = Math.min(activeIndex, entries.length - 1);
  const active = entries[safeIndex];
  const sectionTitle = titulo_seccion?.trim() || "Pasa sin tocar la puerta.";
  const sectionSubtitle =
    subtitulo_seccion?.trim() || "Recorre el proyecto desde donde estés, a tu ritmo.";
  const panelTitle = titulo_recorrido?.trim() || "Recorrido Virtual";
  const panelSubtitle =
    subtitulo_recorrido?.trim() || "Haz click en una de las opciones para recorrer la fachada.";

  return (
    <section
      data-layout="recorrido_virtual"
      className={`w-full bg-white pb-80 pt-48 md:pb-100 md:pt-50 ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-32 md:gap-30 md:px-72">
        <header className="flex flex-col gap-12 px-16 md:px-0">
          <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-58 text-black">
            {sectionTitle}
          </h2>
          <p className="m-0 font-poppins text-17 font-light leading-22 text-[#555555]">
            {sectionSubtitle}
          </p>
        </header>

        <div className="relative flex h-700 w-full flex-row overflow-hidden md:h-800">
          <aside className="relative z-10 flex h-full w-1/2 max-w-220 shrink-0 flex-col bg-[#e0e0e0] md:w-401 md:max-w-none">
            <div className="flex flex-col px-16 pt-29 md:gap-12 md:px-30 md:pt-46">
              <h3 className="m-0 max-w-177 font-libre-bodoni text-36 font-normal leading-40 text-[#383838] md:max-w-none">
                {panelTitle}
              </h3>
              <p className="m-0 mt-26 max-w-188 font-poppins text-13 font-light leading-18 text-[#383838] md:mt-0 md:max-w-none md:text-15 md:leading-20">
                {panelSubtitle}
              </p>
            </div>

            <div className="mt-53 min-h-0 flex-1 overflow-y-auto px-16 md:mt-16 md:px-30">
              <div className="flex w-full max-w-188 flex-col overflow-hidden rounded-4 md:max-w-329">
                {entries.map((entry, index) => {
                  const isActive = index === safeIndex;
                  return (
                    <button
                      key={entry.key}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`flex w-full cursor-pointer items-center border-0 border-b border-solid border-[#aeaeae] px-18 py-13 text-left font-poppins text-14 font-normal leading-[1.4] text-[#555555] transition-colors last:border-b-0 md:px-26 md:text-18 md:leading-[1.5] ${
                        isActive ? "bg-[#c1c1c1]" : "bg-[#e0e0e0] hover:bg-[#d4d4d4]"
                      }`}
                    >
                      {entry.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              aria-label="Volver al inicio del recorrido"
              className="mb-20 mt-8 flex size-51 shrink-0 cursor-pointer items-center justify-center self-start border-0 bg-transparent p-0 pl-25 md:mx-30 md:pl-0"
            >
              <Image src="/icons/arrow-back.svg" alt="" width={24} height={24} aria-hidden />
            </button>
          </aside>

          <div className="relative h-full min-w-0 flex-1">
            <Image
              key={active.imageUrl}
              src={active.imageUrl}
              alt={active.label}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 70vw, 50vw"
              priority={safeIndex === 0}
            />
          </div>
        </div>
      </div>
    </section>
  );
}