import Image from "next/image";
import Link from "next/link";
import { ProjectHoverImage } from "@/components/ProjectCard";
import type { ACFImage, Delivered } from "@/lib/types";
import { stripHtml, toArray } from "@/lib/utils";

/** Dirección de la ficha; si falta, el distrito. Normaliza "245,San Isidro." a "245, San Isidro". */
function getDireccion(project: Delivered): string | undefined {
  const detalle = toArray(project.acf.sections).find(
    (section) => section.acf_fc_layout === "detalle",
  );
  const direccion = stripHtml(detalle?.direccion)
    .replace(/,(?=\S)/g, ", ")
    .replace(/\.$/, "");
  return direccion || project.acf.distrito;
}

/** Foto del hover: la primera de la galería (la portada ya es la imagen destacada). */
function getHoverImage(project: Delivered): ACFImage | undefined {
  const galeria = toArray(project.acf.sections).find(
    (section) => section.acf_fc_layout === "galeria",
  );
  return toArray(galeria?.imagenes)[0];
}

/** Más ancho que la tarjeta: una foto 3:2 se recorta para cubrir el alto. */
const CARD_IMAGE_SIZES = "(max-width: 767px) 123vw, 780px";

export function DeliveredCard({
  project,
  layout = "default",
  priority = false,
  showYear = true,
}: {
  project: Delivered;
  /** Carrusel home (Figma): pie de foto con título + año siempre visible. */
  layout?: "default" | "homeGallery";
  priority?: boolean;
  /** Solo en `homeGallery`. */
  showYear?: boolean;
}) {
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const isHomeGallery = layout === "homeGallery";

  if (isHomeGallery) {
    return (
      <Link
        href={`/entregados/${project.slug}`}
        prefetch={false}
        data-card="entregado"
        className="group relative flex h-full w-full min-w-0 flex-col overflow-hidden bg-near-black text-white"
      >
        {image?.source_url && (
          <Image
            src={image.source_url}
            alt={image.alt_text || project.title.rendered}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            sizes="(max-width: 768px) 382px, 500px"
            priority={priority}
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent from-[25%] to-black to-[107.72%]" />
        <div className="relative z-10 mt-auto p-20">
          <div className="flex flex-col gap-2 text-left">
            <h3 className="m-0 font-poppins text-17 font-medium leading-22 text-white">
              {project.title.rendered}
            </h3>
            {showYear && project.acf.ano && (
              <p className="m-0 font-poppins text-15 font-light leading-20 text-[#c1c1c1]">
                {project.acf.ano}
              </p>
            )}
          </div>
        </div>
      </Link>
    );
  }

  const direccion = getDireccion(project);
  // Recorte de WP antes que el original: el optimizador de Next corta la descarga a los 7s
  // y los originales pesados no llegan (ver ProjectHoverImage).
  const sizes = image?.media_details?.sizes;
  const imageUrl =
    sizes?.["1536x1536"]?.source_url ?? sizes?.large?.source_url ?? image?.source_url;

  return (
    <Link
      href={`/entregados/${project.slug}`}
      prefetch={false}
      data-card="entregado"
      data-project-card
      className="relative flex h-full w-full min-w-0 flex-col overflow-hidden rounded-t-[5px] bg-near-black text-white [&_.project-card-hover-image]:scale-100 focus-visible:[&_.project-card-hover-image]:opacity-100"
    >
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={image?.alt_text || project.title.rendered}
          fill
          className="object-cover"
          sizes={CARD_IMAGE_SIZES}
          priority={priority}
        />
      )}
      {/* El hover solo cambia de foto (sin zoom); los textos quedan siempre visibles. */}
      <ProjectHoverImage value={getHoverImage(project)} sizes={CARD_IMAGE_SIZES} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-180 bg-gradient-to-b from-transparent to-[#000] to-[107.72%] md:h-380" />
      {/* Textos de móvil pasados del frame de 440 (36/15/13) a la base de 414 del proyecto,
          para que títulos y direcciones corten línea igual que en Figma. */}
      <div className="relative z-10 mt-auto flex flex-col gap-12 p-20 md:gap-16 md:pb-37 md:pl-38 md:pr-30">
        <div className="flex items-end gap-20">
          <h4 className="m-0 min-w-0 flex-1 font-libre-bodoni text-34 font-normal leading-38 text-white md:text-36 md:leading-40">
            {project.title.rendered}
          </h4>
          <span className="hidden shrink-0 whitespace-nowrap font-poppins text-15 font-light leading-20 md:block">
            Ver proyecto &rarr;
          </span>
        </div>
        <hr className="m-0 -mt-px h-px w-full border-0 bg-white/60" />
        <div className="flex items-end gap-12">
          <p className="m-0 min-w-0 flex-1 font-poppins text-14 font-medium leading-19 text-white md:text-17 md:leading-22">
            {direccion}
          </p>
          <span className="shrink-0 whitespace-nowrap font-poppins text-12 font-light leading-17 md:hidden">
            Ver proyecto &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
