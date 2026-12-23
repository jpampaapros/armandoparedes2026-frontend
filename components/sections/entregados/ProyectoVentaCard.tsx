import Image from "next/image";
import { firstDescriptionHtmlBlock, ProjectHoverImage } from "@/components/ProjectCard";
import { SmartLink } from "@/components/SmartLink";
import type { Project } from "@/lib/types";

/** La tarjeta mide 560, pero las fotos apaisadas se recortan a cuadrado y necesitan más ancho. */
const IMAGE_SIZES = "817px";

/** Tarjeta cuadrada (560x560) del carrusel desktop de "Proyectos en venta" en la interna de entregados. */
export function ProyectoVentaCard({ project }: { project: Project }) {
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const distrito = project._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "distrito");
  const descripcion = project.acf.descripcion?.trim() ?? "";
  const estado = project.acf.descripcion_simple?.trim() || firstDescriptionHtmlBlock(descripcion);

  return (
    <article data-project-card className="relative h-560 w-560 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden rounded-5 bg-black">
        {image?.source_url && (
          <Image
            src={image.source_url}
            alt={image.alt_text || project.title.rendered}
            fill
            className="object-cover"
            sizes={IMAGE_SIZES}
          />
        )}
        <ProjectHoverImage value={project.acf.general_imagen_hover} sizes={IMAGE_SIZES} />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-380 bg-gradient-to-b from-transparent to-black to-[107.72%]" />

      <div className="absolute bottom-37 left-38 right-30 flex flex-col items-start gap-24 text-white">
        {estado && (
          <div
            className="max-w-full rounded-4 border border-[#ffffff42] bg-[#70707061] px-12 py-4 font-poppins text-15 font-light uppercase leading-20 backdrop-blur-[7.3px] [&_*]:m-0"
            dangerouslySetInnerHTML={{ __html: estado }}
          />
        )}
        <div className="flex w-full flex-col gap-16">
          <div className="flex items-end gap-20">
            <h3
              className="m-0 min-w-0 flex-1 font-libre-bodoni text-36 font-normal leading-40"
              dangerouslySetInnerHTML={{ __html: project.title.rendered }}
            />
            <span aria-hidden="true" className="shrink-0 whitespace-nowrap font-poppins text-15 font-light leading-20">
              Ver proyecto &rarr;
            </span>
          </div>
          <hr className="m-0 -mt-1 h-1 w-full border-0 bg-white/60" />
          <div className="flex items-center gap-20 font-poppins">
            <span className="min-w-0 flex-1 text-17 font-medium leading-22">{distrito?.name}</span>
            {descripcion && (
              <div
                className="min-w-0 flex-1 text-right text-13 font-light leading-18 [&_p]:m-0 [&_p]:inline"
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
