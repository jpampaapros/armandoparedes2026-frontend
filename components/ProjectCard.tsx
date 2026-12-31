"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useState } from "react";
import { SmartLink } from "@/components/SmartLink";
import { getPublicCmsUrl } from "@/lib/urls";
import type { Project, WPMedia } from "@/lib/types";

/** Primera etiqueta del WYSIWYG (p. ej. el pill); el resto sigue en la fila inferior de desktop. */
export function firstDescriptionHtmlBlock(html: string): string {
  const trimmed = html.trim();
  const match = trimmed.match(/^<([a-zA-Z][\w-]*)[^>]*>[\s\S]*?<\/\1>/);
  return match?.[0] ?? trimmed;
}

export function ProjectHoverImage({ value, sizes }: {
  value: Project["acf"]["general_imagen_hover"];
  sizes: string;
}) {
  // Se prefiere un recorte de WP al original: el optimizador de Next corta la descarga
  // externa a los 7s y los originales pesados (varios MB) no llegan, dando 500.
  const sizedUrl = value && typeof value === "object"
    ? [value.sizes?.large, value.sizes?.["1536x1536"]].find((s): s is string => typeof s === "string")
    : undefined;
  const directUrl = typeof value === "string" && !/^\d+$/.test(value)
    ? value
    : value && typeof value === "object" ? sizedUrl ?? value.url : undefined;
  const mediaId = typeof value === "number" || (typeof value === "string" && /^\d+$/.test(value))
    ? Number(value)
    : value && typeof value === "object" ? value.ID ?? value.id : undefined;
  const [resolved, setResolved] = useState<{ id: number; url: string }>();
  const [failedUrl, setFailedUrl] = useState<string>();

  useEffect(() => {
    if (directUrl || !mediaId) return;
    const controller = new AbortController();
    async function resolveImage() {
      try {
        const response = await fetch(
          `${getPublicCmsUrl()}/wp-json/wp/v2/media/${mediaId}?_fields=source_url`,
          { signal: controller.signal },
        );
        if (!response.ok) return;
        const media: Pick<WPMedia, "source_url"> = await response.json();
        if (!controller.signal.aborted && media.source_url) {
          setResolved({ id: mediaId!, url: media.source_url });
        }
      } catch {
        // Keep the featured image when the optional hover image is unavailable.
      }
    }
    void resolveImage();
    return () => controller.abort();
  }, [directUrl, mediaId]);

  const url = directUrl || (resolved?.id === mediaId ? resolved?.url : undefined);
  if (!url || url === failedUrl) return null;

  return (
    <Image
      src={url}
      alt=""
      fill
      sizes={sizes}
      onError={() => setFailedUrl(url)}
      className="project-card-hover-image pointer-events-none object-cover opacity-0 scale-105 transition-[opacity,scale] duration-500 ease-out motion-reduce:scale-100 motion-reduce:transition-none"
    />
  );
}

export function ProjectCard({
  project,
  compact = false,
  mobileDescriptionSemibold = false,
  saleCarousel = false,
  saleListing = false,
  projectPageMobile = false,
  desktopTopRadiusOnly = false,
}: {
  project: Project;
  compact?: boolean;
  mobileDescriptionSemibold?: boolean;
  saleCarousel?: boolean;
  saleListing?: boolean;
  /** Tarjeta móvil de «Otros proyectos» en ficha (Figma `20147:23638`). */
  projectPageMobile?: boolean;
  /** Carrusel «proyectos en venta» en desktop: radio solo arriba (Figma). */
  desktopTopRadiusOnly?: boolean;
}) {
  const masProyectosMobile = saleCarousel && projectPageMobile;
  const sliderCard = compact || saleCarousel;
  const [showAlternateImage, setShowAlternateImage] = useState(false);
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const mobileImage = saleCarousel || saleListing ? project.acf.general_imagen_mobile : undefined;
  const mobileImageUrl = mobileImage ? mobileImage.url : undefined;
  const imageSizes = masProyectosMobile
    ? "(max-width: 768px) 358px, 560px"
    : saleCarousel
    ? "(max-width: 768px) 382px, 817px"
    : saleListing
      ? "(max-width: 768px) 382px, 50vw"
      : "(max-width: 768px) 382px, 584px";
  const distrito = project._embedded?.["wp:term"]
    ?.flat()
    .find((t) => t.taxonomy === "distrito");
  const descripcionSimple = project.acf.descripcion_simple?.trim() ?? "";

  return (
    <article
      data-project-card
      data-sale-carousel={saleCarousel || undefined}
      data-sale-listing={saleListing || undefined}
      data-alternate-image={showAlternateImage || undefined}
      className={`group relative flex w-full min-w-0 flex-col overflow-hidden bg-black ${
        // Proyectos en venta: 465 en móvil y 584 desde md.
        saleListing
          ? "h-370 max-md:rounded-5 md:h-800"
          : saleCarousel
            ? `h-370 max-md:rounded-5 md:h-665 md:w-full ${desktopTopRadiusOnly ? "md:rounded-t-5" : "md:rounded-5"}`
            : compact
              ? "h-430 md:max-w-630 md:h-680"
              : "h-465 md:max-w-630 md:h-825 md:max-lap:h-640"
      }`}
    >
      {(image?.source_url || mobileImageUrl) && (
        <picture>
          {mobileImageUrl && (
            <source
              media="(max-width: 767px)"
              srcSet={
                getImageProps({
                  src: mobileImageUrl,
                  alt: "",
                  fill: true,
                  sizes: imageSizes,
                }).props.srcSet
              }
              sizes={imageSizes}
            />
          )}
          <Image
            src={image?.source_url || mobileImageUrl!}
            alt={image?.alt_text || project.title.rendered}
            fill
            className="object-cover"
            sizes={imageSizes}
          />
        </picture>
      )}

      <ProjectHoverImage
        value={project.acf.general_imagen_hover}
        sizes={
          saleCarousel
            ? "(max-width: 768px) 382px, 817px"
            : "(max-width: 768px) 382px, 630px"
        }
      />

      {/* Velo negro del diseño: arranca transparente arriba y oscurece el tercio inferior
          para que el título, la descripción y el botón blancos tengan contraste sobre la
          foto. Va después de las dos imágenes para cubrir también la de hover. */}
      <div
        className={`project-card-veil pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
          saleListing
            ? "bg-gradient-to-t from-black/85 via-black/55 via-40% to-transparent to-85% max-md:top-auto max-md:h-180 max-md:bg-gradient-to-b max-md:from-transparent max-md:to-black md:top-auto md:h-[380px] md:bg-gradient-to-b md:from-transparent md:to-black"
            : masProyectosMobile
              ? "bg-gradient-to-t from-black/85 via-black/55 via-40% to-transparent to-85% max-md:top-auto max-md:h-180 max-md:bg-gradient-to-b max-md:from-transparent max-md:to-black"
              : "bg-gradient-to-t from-black/85 via-black/55 via-40% to-transparent to-85%"
        }`}
      />

      {project.acf.general_imagen_hover && (
        <button
          type="button"
          aria-label="Cambiar imagen del proyecto"
          aria-pressed={showAlternateImage}
          onClick={() => setShowAlternateImage((visible) => !visible)}
          className="absolute inset-0 z-0 cursor-pointer border-0 bg-transparent p-0 md:hidden"
        />
      )}

      {saleListing ? (
        <div
          data-card-content
          className="relative z-10 mt-auto hidden flex-col gap-24 pb-37 pl-38 pr-30 md:flex"
        >
          {descripcionSimple ? (
            <span className="inline-flex w-fit rounded-4 border border-[#ffffff42] bg-[#70707061] px-12 py-4 font-poppins text-15 font-light leading-20 text-white backdrop-blur-[7px]">
              {descripcionSimple}
            </span>
          ) : null}
          <div className="flex w-full flex-col gap-16">
            <div className="flex items-end gap-20 text-white">
              <h3 className="m-0 min-w-0 flex-1 font-libre-bodoni text-40 font-normal leading-40">
                {project.title.rendered}
              </h3>
              <span className="shrink-0 font-poppins text-15 font-light leading-20 text-white">
                Ver proyecto &rarr;
              </span>
            </div>
            <hr className="m-0 h-px w-full border-0 bg-white" />
            <div className="flex items-center gap-20 text-white">
              {distrito ? (
                <span className="min-w-0 flex-1 font-poppins text-17 font-medium leading-22">
                  {distrito.name}
                </span>
              ) : (
                <span className="flex-1" />
              )}
              {project.acf.descripcion?.trim() ? (
                <div
                  data-card-description
                  className="min-w-0 flex-1 text-right font-poppins text-13 font-light leading-18 [&_p]:m-0"
                  dangerouslySetInnerHTML={{ __html: project.acf.descripcion }}
                />
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div
        data-card-content
        className={`relative z-10 mt-auto flex flex-col gap-16 p-24 md:p-54 ${saleCarousel && !masProyectosMobile ? "max-md:gap-0" : ""} ${masProyectosMobile ? "max-md:gap-16 max-md:p-20" : ""} ${saleListing ? "hidden" : ""}`}
      >
        <div className={`flex flex-col ${masProyectosMobile ? "max-md:gap-16" : ""}`}>
          {descripcionSimple && saleCarousel && (
            <div
              className={`w-fit max-w-full rounded-4 mb-40 md:mb-20 md:px-12 md:py-4 ${
                masProyectosMobile
                  ? "mb-0 border border-[#ffffff42] bg-[#70707061] px-12 py-2 md:py-4 backdrop-blur-[7px] md:mb-20 md:border-white/70 md:bg-black/30 md:px-14 md:py-6"
                  : "mb-12 border border-white/70 bg-[#707070]/38 px-12 py-2 md:py-4"
              }`}
              data-card-badge
            >
              <span
                className={`font-poppins uppercase text-white ${
                  masProyectosMobile
                    ? "text-10 font-light leading-17 tracking-[0.05em] md:text-15 md:font-medium md:leading-none md:tracking-normal"
                    : "text-10 font-medium leading-none md:text-15"
                }`}
              >
                {descripcionSimple}
              </span>
            </div>
          )}
          <div className={`flex flex-col ${masProyectosMobile ? "max-md:gap-12" : ""}`}>
          <div className={`flex items-center justify-between ${masProyectosMobile ? "max-md:block" : ""}`}>
            <h3
              className={`mb-16 text-36 leading-0 text-white md:text-nowrap ${
                saleCarousel ? "normal-case font-libre-bodoni font-regular max-md:mb-16" : saleListing ? "font-libre-bodoni font-normal normal-case max-md:mb-0" : "uppercase"
              } ${masProyectosMobile ? "max-md:mb-0 max-md:text-36 max-md:leading-0" : ""} ${sliderCard && !saleListing ? "md:text-25" : saleListing ? "max-md:text-14" : "md:text-25 font-bold font-gotham"}`}
            >
              {project.title.rendered}
            </h3>
            {!saleListing && (
            <SmartLink
              link={{
                title: "Ver proyecto",
                url: `/proyectos/${project.slug}`,
                target: "",
              }}
              className={`${saleCarousel ? "hidden md:inline-flex" : "inline-flex"} relative z-30 h-50 w-full 
              items-center justify-end px-10 font-poppins text-white transition-colors duration-500 ease-out motion-reduce:transition-none md:w-250 ${sliderCard ? "md:text-13 font-light" : "md:text-16 font-sd"}`}
            >
              Ver proyecto &rarr;
            </SmartLink>
            )}
          </div>
          {!saleListing && <hr className="my-0 h-px w-full border-0 bg-white" />}
          {saleCarousel && (
            <div
              className={`flex items-center justify-between md:hidden ${
                masProyectosMobile ? "max-md:items-end max-md:pt-0" : "pt-12"
              }`}
            >
              {distrito && (
                <span
                  className={`font-poppins font-medium text-white [text-box:trim-both_cap_alphabetic] ${
                    masProyectosMobile
                      ? "text-15 leading-20"
                      : "text-15 leading-none"
                  }`}
                >
                  {distrito.name}
                </span>
              )}
              <SmartLink
                link={{
                  title: "Ver proyecto",
                  url: `/proyectos/${project.slug}`,
                  target: "",
                }}
                className={`relative z-30 inline-flex shrink-0 items-center justify-end text-white transition-colors duration-500 ease-out motion-reduce:transition-none ${
                  masProyectosMobile
                    ? "h-auto px-0 font-poppins text-13 font-light leading-18"
                    : "h-50 px-10 font-poppins text-16 font-light"
                }`}
              >
                Ver proyecto &rarr;
              </SmartLink>
            </div>
          )}
          </div>
          {!saleListing && (
          <div className="hidden items-center justify-between pt-16 md:flex">
            {distrito && (
              <span
                className={`font-poppins text-17 font-medium leading-none text-white [text-box:trim-both_cap_alphabetic] ${saleCarousel ? "" : "md:text-16"}`}
              >
                {distrito.name}
              </span>
            )}
            <div
              data-card-description
              className={`font-poppins text-16 leading-20 text-white ${sliderCard ? "md:text-13 md:leading-18 inline-flex gap-5" : "md:text-18 md:leading-26"} [&_p]:my-0 ${mobileDescriptionSemibold ? "[&_p]:font-semibold md:[&_p]:font-light" : "[&_p]:font-light"}`}
              dangerouslySetInnerHTML={{
                __html: project.acf.descripcion || "",
              }}
            />
          </div>
          )}
        </div>
      </div>

      {saleListing ? (
        <div
          data-card-content
          className="relative z-10 mt-auto flex flex-col gap-16 px-20 pb-20 pt-0 md:hidden"
        >
          {descripcionSimple ? (
            <span className="inline-flex w-fit max-w-full rounded-4 border border-[#ffffff42] bg-[#70707061] px-12 py-4 font-poppins text-10 font-light uppercase leading-17 tracking-[0.05em] text-white backdrop-blur-[7px]">
              {descripcionSimple}
            </span>
          ) : null}
          <div className="flex flex-col gap-12">
            <h3 className="m-0 font-libre-bodoni text-36 font-normal leading-40 text-white">
              {project.title.rendered}
            </h3>
            <hr className="m-0 h-px w-full border-0 bg-white" />
            <div className="flex items-end gap-20 text-white">
              {distrito ? (
                <span className="min-w-0 flex-1 font-poppins text-15 font-medium leading-20">
                  {distrito.name}
                </span>
              ) : (
                <span className="flex-1" />
              )}
              <span className="shrink-0 font-poppins text-13 font-light leading-18">
                Ver proyecto &rarr;
              </span>
            </div>
          </div>
        </div>
      ) : null}
      {(saleCarousel || saleListing) && (
        // Enlace que cubre toda la tarjeta: clicleable completo en móvil y desktop.
        <SmartLink
          link={{ title: "Ver proyecto", url: `/proyectos/${project.slug}` }}
          className={`absolute inset-0 z-20 text-white ${saleCarousel ? "hidden md:block" : ""}`}
        >
          <span className="sr-only">Ver proyecto {project.title.rendered}</span>
          {/* El "+" solo se muestra en móvil; en desktop el diseño usa el botón "Ver proyecto". */}
          <span
            className={`absolute bottom-12 right-12 flex md:hidden ${
              saleListing || masProyectosMobile ? "hidden" : "h-36 w-36 items-center justify-center"
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 32 32"
              fill="none"
              className="h-30 w-30"
            >
              <path
                d="M16 2v28M2 16h28"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </SmartLink>
      )}
    </article>
  );
}

export function getProjectFilterTags(project: Project): { distrito?: string; tipo?: string; area: number } {
  const distrito = project._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "distrito");
  return {
    distrito: distrito?.name,
    tipo: project.acf.tipo,
    area: Number(project.acf.metros || 0),
  };
}

export function formatAreaFilter(area: number): string {
  if (area < 60) return "0-60 m²";
  if (area < 100) return "60-100 m²";
  if (area < 150) return "100-150 m²";
  return "150+ m²";
}

export const AREA_FILTER_LABELS = ["0-60 m²", "60-100 m²", "100-150 m²", "150+ m²"];
