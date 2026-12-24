import Image, { getImageProps } from "next/image";
import { firstDescriptionHtmlBlock, ProjectHoverImage } from "@/components/ProjectCard";
import { SmartLink } from "@/components/SmartLink";
import type { Project } from "@/lib/types";

/** Las fotos apaisadas se recortan casi a cuadrado y necesitan más ancho que la tarjeta. */
const IMAGE_SIZES = "(max-width: 767px) 116vw, 817px";

/** Tarjeta (337x320 en móvil, 560x560 en desktop) del carrusel de "Proyectos en venta" en la interna de entregados. */
export function ProyectoVentaCard({ project }: { project: Project }) {
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const mobileImageUrl = (project.acf.general_imagen_mobile || undefined)?.url;
  const imageUrl = image?.source_url || mobileImageUrl;
  const distrito = project._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "distrito");
  const descripcion = project.acf.descripcion?.trim() ?? "";
  const estado = project.acf.descripcion_simple?.trim() || firstDescriptionHtmlBlock(descripcion);

  return (
    <article data-project-card className="relative h-320 w-337 overflow-hidden md:h-560 md:w-560">
      <div className="absolute inset-0 overflow-hidden rounded-5 bg-black">
        {imageUrl && (
          <picture>
            {mobileImageUrl && (
              <source
                media="(max-width: 767px)"
                srcSet={getImageProps({ src: mobileImageUrl, alt: "", fill: true, sizes: IMAGE_SIZES }).props.srcSet}
                sizes={IMAGE_SIZES}
              />
            )}
            <Image
              src={imageUrl}
              alt={image?.alt_text || project.title.rendered}
              fill
              className="object-cover"
              sizes={IMAGE_SIZES}
            />
          </picture>
        )}
        <ProjectHoverImage value={project.acf.general_imagen_hover} sizes={IMAGE_SIZES} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-169 bg-gradient-to-b from-transparent to-black to-[107.72%] md:h-380" />

      <div className="absolute inset-x-19 bottom-19 flex flex-col items-start gap-15 text-white md:bottom-37 md:left-38 md:right-30 md:gap-24">
        {estado && (
          <div
            className="max-w-full rounded-4 border border-[#ffffff42] bg-[#70707061] px-11 py-4 font-poppins text-10 font-light uppercase leading-16 backdrop-blur-[7.3px] md:px-12 md:text-15 md:leading-20 [&_*]:m-0 max-md:[&_*]:font-light"
            dangerouslySetInnerHTML={{ __html: estado }}
          />
        )}
        <div className="flex w-full flex-col gap-11 md:gap-16">
          <div className="flex items-end gap-20">
            <h3
              className="m-0 min-w-0 flex-1 font-libre-bodoni text-34 font-normal leading-38 md:text-36 md:leading-40"
              dangerouslySetInnerHTML={{ __html: project.title.rendered }}
            />
            <span aria-hidden="true" className="hidden shrink-0 whitespace-nowrap font-poppins text-15 font-light leading-20 md:block">
              Ver proyecto &rarr;
            </span>
          </div>
          <hr className="m-0 -mt-1 h-1 w-full border-0 bg-white/60" />
          <div className="flex items-center gap-12 font-poppins md:gap-20">
            <span className="min-w-0 flex-1 text-14 font-medium leading-19 md:text-17 md:leading-22">{distrito?.name}</span>
            <span aria-hidden="true" className="shrink-0 whitespace-nowrap text-12 font-light leading-17 md:hidden">
              Ver proyecto &rarr;
            </span>
            {descripcion && (
              <div
                className="hidden min-w-0 flex-1 text-right text-13 font-light leading-18 md:block [&_p]:m-0 [&_p]:inline"
                dangerouslySetInnerHTML={{ __html: descripcion }}
              />
            )}
          </div>
        </div>
      </div>

      <SmartLink
        link={{ title: "Ver proyecto", url: `/proyectos/${project.slug}` }}
        className="absolute inset-0 z-10"
      >
        <span className="sr-only">Ver proyecto {project.title.rendered}</span>
      </SmartLink>
    </article>
  );
}
