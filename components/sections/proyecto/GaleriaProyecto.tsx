"use client";

import { useEffect, useMemo, useState } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import Image from "next/image";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage, ProjectGaleriaTab } from "@/lib/types";
import { stripHtml } from "@/lib/utils";

type GaleriaProyectoProps = {
  titulo?: string;
  descripcion?: string;
  tabs?: ProjectGaleriaTab[];
  color_fondo?: string;
  color_activo?: string;
  color_barra_tabs_movil?: string;
  color_active_tab_movil?: string;
  ocultar_en_movil?: boolean;
  titulo_flotante?: string;
};

type GaleriaSlide = {
  imagen?: ACFImage;
  titulo?: string;
  descripcion?: string;
};

export function GaleriaProyecto(props: GaleriaProyectoProps) {
  const {
    descripcion,
    tabs = [],
    color_fondo,
    ocultar_en_movil = false,
  } = props;

  const slides = useMemo(() => {
    const flat: GaleriaSlide[] = [];
    tabs.forEach((tab, tabIndex) => {
      const tabDescription =
        tab.descripcion?.trim() || (tabIndex === 0 ? descripcion : undefined);
      for (const item of tab.imagenes || []) {
        flat.push({
          imagen: item.imagen,
          titulo: tab.titulo,
          descripcion: tabDescription,
        });
      }
    });
    return flat;
  }, [tabs, descripcion]);

  const [api, setApi] = useState<EmblaCarouselType>();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!api) return;

    const updateProgress = () => {
      setScrollProgress(api.scrollProgress());
    };

    updateProgress();
    api.on("scroll", updateProgress);
    api.on("reInit", updateProgress);
    api.on("select", updateProgress);

    return () => {
      api.off("scroll", updateProgress);
      api.off("reInit", updateProgress);
      api.off("select", updateProgress);
    };
  }, [api]);

  if (slides.length === 0) return null;

  const thumbShare = slides.length > 1 ? Math.min(1, 1.2 / slides.length) : 1;
  const thumbWidthPercent = thumbShare * 100;
  const thumbOffsetPercent = scrollProgress * Math.max(0, 100 - thumbWidthPercent);

  return (
    <section
      data-layout="galeria"
      className={`w-full flex-col bg-white ${ocultar_en_movil ? "hidden md:flex" : "flex"}`}
      style={color_fondo ? { backgroundColor: color_fondo } : undefined}
    >
      <div className="flex w-full flex-col gap-32 px-12 py-65 md:pt-12 md:gap-48 md:pb-50">
        <EmblaSlider
          slides={slides}
          className="w-full"
          slidesPerView={{ base: 1.12, md: 1.2 }}
          gap={12}
          align="start"
          loop={false}
          showArrows={false}
          showBullets={false}
          draggable
          onApiReady={setApi}
          renderSlide={(slide) => (
            <article className="flex w-full flex-col gap-26">
              <div className="relative h-420 w-full overflow-hidden md:h-800">
                {slide.imagen?.url ? (
                  <Image
                    src={slide.imagen.url}
                    alt={slide.imagen.alt || slide.titulo || "Área del departamento"}
                    fill
                    sizes="(max-width: 768px) 370px, 1186px"
                    className="object-cover"
                    draggable={false}
                  />
                ) : (
                  <div className="h-full w-full bg-[#eee]" />
                )}
              </div>

              {(slide.titulo || slide.descripcion) && (
                <div className="flex max-w-305 flex-col gap-18">
                  {slide.titulo?.trim() && (
                    <h3 className="m-0 font-libre-bodoni text-36 font-normal leading-40 text-black">
                      {slide.titulo.trim()}
                    </h3>
                  )}
                  {stripHtml(slide.descripcion).trim() && (
                    <div
                      className="font-poppins text-15 font-light leading-20 [&_*]:text-[#868686] md:text-17 md:leading-22 [&_p]:m-0 [&_p+p]:mt-8"
                      dangerouslySetInnerHTML={{ __html: slide.descripcion! }}
                    />
                  )}
                </div>
              )}
            </article>
          )}
        />

        {slides.length > 1 && (
          <div
            className="h-6 w-full overflow-hidden rounded-full bg-[#eee]"
            aria-hidden
          >
            <div
              className="h-6 rounded-full bg-[#e0e0e0] transition-[margin-left] duration-150 ease-out"
              style={{
                width: `${thumbWidthPercent}%`,
                marginLeft: `${thumbOffsetPercent}%`,
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}