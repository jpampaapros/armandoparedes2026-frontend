"use client";

import Image from "next/image";
import Link from "next/link";
import type { Delivered } from "@/lib/types";

export function DeliveredCard({
  project,
  size = "small",
  layout = "default",
  priority = false,
  showYear = true,
  showButton = false,
  distrito,
  mobileYear24 = false,
  strongVeil = false,
}: {
  project: Delivered;
  size?: "large" | "medium" | "small";
  /** Carrusel home (Figma): pie de foto con título + año siempre visible. */
  layout?: "default" | "homeGallery";
  priority?: boolean;
  showYear?: boolean;
  showButton?: boolean;
  distrito?: string;
  mobileYear24?: boolean;
  strongVeil?: boolean;
}) {
  const image = project._embedded?.["wp:featuredmedia"]?.[0];
  const isLarge = size === "large";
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

  const titleClass = isLarge
    ? "text-20 md:text-36"
    : size === "medium"
      ? "text-20 md:text-20"
      : "text-20 md:text-16";
  const metaClass = isLarge
    ? "text-16 md:text-24"
    : size === "medium"
      ? "text-16 md:text-18"
      : "text-16 md:text-16";
  const paddingClass = isLarge
    ? "p-16 md:p-54"
    : size === "medium"
      ? "p-16 md:p-30"
      : "p-16 md:p-20";
  const yearClass = mobileYear24
    ? isLarge
      ? "text-24 md:text-24"
      : "text-24 md:text-16"
    : metaClass;

  return (
    <Link
      href={`/entregados/${project.slug}`}
      prefetch={false}
      data-card="entregado"
      className={`group relative flex h-full w-full min-w-0 flex-col overflow-hidden bg-near-black text-white ${paddingClass}`}
    >
      {image?.source_url && (
        <Image
          src={image.source_url}
          alt={image.alt_text || project.title.rendered}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 382px, 630px"
          priority={priority}
        />
      )}
      {/* Velo + texto: ocultos hasta hover/focus; en mobile siempre visibles. */}
      <div
        className={`absolute inset-0 bg-gradient-to-t opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none max-md:opacity-100 ${
          strongVeil
            ? "from-black/85 via-black/75 via-40% to-transparent to-85%"
            : "from-black/70 via-transparent to-transparent"
        }`}
      />
      <div className="relative z-10 mt-auto flex flex-col gap-10 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none max-md:opacity-100">
        <div className="flex flex-col gap-8">
          <h3 className={`font-gotham font-bold uppercase leading-[1.1] text-white ${titleClass}`}>
            {project.title.rendered}
          </h3>
          <hr className="h-px w-full border-0 bg-white" />
        </div>
        {distrito && (
          <p className={`font-poppins font-light leading-[1.2] text-white ${metaClass}`}>
            {distrito}
          </p>
        )}
        {showYear && (
          <p className={`font-poppins font-light leading-[1.2] text-white ${yearClass}`}>
            {project.acf.ano}
          </p>
        )}
        {showButton && (
          <span className="inline-flex h-40 w-max items-center justify-center border border-white px-20 font-gotham text-14 font-bold normal-case text-white transition-colors duration-300 hover:bg-white hover:text-near-black group-focus-visible:bg-white group-focus-visible:text-near-black motion-reduce:transition-none md:h-50 md:text-16">
            Ver proyecto
          </span>
        )}
      </div>
    </Link>
  );
}
