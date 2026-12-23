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
}: {
  project: Project;
  compact?: boolean;
  mobileDescriptionSemibold?: boolean;
  saleCarousel?: boolean;
  saleListing?: boolean;
}) {
  const sliderCard = compact || saleCarousel;
  const [showAlternateImage, setShowAlternateImage] = useState(false);
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const mobileImage = saleCarousel || saleListing ? project.acf.general_imagen_mobile : undefined;
  const mobileImageUrl = mobileImage ? mobileImage.url : undefined;
  const imageSizes = saleCarousel ? "(max-width: 768px) 382px, 817px" : "(max-width: 768px) 382px, 584px";
  const distrito = project._embedded?.["wp:term"]
    ?.flat()
    .find((t) => t.taxonomy === "distrito");
  const descripcionHtml = project.acf.descripcion?.trim() ?? "";
  const descripcionBadgeHtml = descripcionHtml ? firstDescriptionHtmlBlock(descripcionHtml) : "";

  return (
    <article
      data-project-card
      data-sale-carousel={saleCarousel || undefined}
      data-sale-listing={saleListing || undefined}
      data-alternate-image={showAlternateImage || undefined}
      className={`group relative flex w-full min-w-0 flex-col overflow-hidden bg-black ${
        // Proyectos en venta: 465 en móvil y 584 desde md.
        saleListing
          ? "h-465 md:h-584"
          : saleCarousel
            ? "h-370 md:w-817 md:h-665"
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
      <div className="project-card-veil pointer-events-none absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none bg-gradient-to-t from-black/85 via-black/55 via-40% to-transparent to-85%" />

      {project.acf.general_imagen_hover && (
        <button
          type="button"
          aria-label="Cambiar imagen del proyecto"
          aria-pressed={showAlternateImage}
          onClick={() => setShowAlternateImage((visible) => !visible)}
          className="absolute inset-0 z-0 cursor-pointer border-0 bg-transparent p-0 md:hidden"
        />
      )}

      {descripcionBadgeHtml && saleListing && (
        <div className="bg-white absolute z-10 md:hidden">
          <span
            data-card-description
            className="font-poppins uppercase leading-none text-white [&_p]:m-0"
            dangerouslySetInnerHTML={{ __html: descripcionBadgeHtml }}
          />
        </div>
      )}

      <div
        data-card-content
        className={`relative z-10 mt-auto flex flex-col gap-16 p-24 md:p-54 ${saleCarousel ? "max-md:gap-0" : ""}`}
      >
        <div className="flex flex-col">
          {descripcionBadgeHtml && saleCarousel && (
            <div
              className="mb-12 w-fit max-w-full rounded border border-white/70 bg-black/30 px-12 py-5 md:mb-20 md:px-14 md:py-6"
              data-card-badge
            >
              <span
                className="font-poppins text-11 font-medium uppercase leading-none text-white md:text-13 [&_*]:m-0"
                dangerouslySetInnerHTML={{ __html: descripcionBadgeHtml }}
              />
            </div>
          )}
          <div className="flex items-center justify-between">
            <h3
              className={`mb-20 text-26 leading-33 text-white ${
                saleCarousel ? "normal-case font-libre-bodoni font-regular max-md:mb-16" : "uppercase"
              } ${sliderCard ? "md:text-25" : "md:text-25 font-bold font-gotham"}`}
            >
              {project.title.rendered}
            </h3>
            <SmartLink
              link={{
                title: "Ver proyecto",
                url: `/proyectos/${project.slug}`,
                target: "",
              }}
              className={`${saleCarousel || saleListing ? "hidden md:inline-flex" : "inline-flex"} relative z-30 h-50 w-full 
              items-center justify-end px-10 font-poppins text-white transition-colors duration-500 ease-out motion-reduce:transition-none md:w-250 ${sliderCard ? "md:text-13 font-light" : "md:text-16 font-semibold"}`}
            >
              Ver proyecto &rarr;
            </SmartLink>
          </div>
          <hr className="my-0 h-px w-full border-0 bg-white" />
          {saleCarousel && (
            <div className="flex items-center justify-between pt-12 md:hidden">
              {distrito && (
                <span className="font-poppins text-17 font-medium leading-none text-white [text-box:trim-both_cap_alphabetic]">
                  {distrito.name}
                </span>
              )}
              <SmartLink
                link={{
                  title: "Ver proyecto",
                  url: `/proyectos/${project.slug}`,
                  target: "",
                }}
                className="relative z-30 inline-flex h-50 shrink-0 items-center justify-end px-10 font-poppins text-16 font-semibold text-white transition-colors duration-500 ease-out motion-reduce:transition-none"
              >
                Ver proyecto &rarr;
              </SmartLink>
            </div>
          )}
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
              className={`font-poppins text-16 flex gap-5 leading-20 text-white ${sliderCard ? "md:text-13 md:leading-18 inline-flex gap-5" : "md:text-18 md:leading-26"} [&_p]:my-0 ${mobileDescriptionSemibold ? "[&_p]:font-semibold md:[&_p]:font-light" : "[&_p]:font-light"}`}
              dangerouslySetInnerHTML={{
                __html: project.acf.descripcion || "",
              }}
            />
          </div>
        </div>
      </div>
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
              saleListing ? "" : "h-36 w-36 items-center justify-center"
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
