"use client";

import Image from "next/image";
import { useState } from "react";
import type { ACFImage } from "@/lib/types";

type ImagenAcfProps = {
  imagen: ACFImage;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Para fotos de más de 1024px de ancho en pantalla: usa el recorte de 1536px. */
  grande?: boolean;
};

/** Imagen de WordPress que llena a su contenedor (`relative`). */
export function ImagenAcf({ imagen, alt, sizes, priority, grande }: ImagenAcfProps) {
  // Recorte de WP antes que el original: el optimizador de Next corta la descarga externa a
  // los 7s y los originales de varios MB terminan en 500 (mismo criterio que ProjectCard).
  const src = [grande && imagen.sizes?.["1536x1536"], imagen.sizes?.large, imagen.sizes?.medium_large, imagen.url].find((s): s is string => typeof s === "string" && s !== "");
  // Si aun así el optimizador falla, el navegador la descarga directo, sin ese límite.
  const [directo, setDirecto] = useState(false);
  if (!src) return null;
  return (
    <Image src={src} alt={alt} fill priority={priority} sizes={sizes} unoptimized={directo} onError={() => setDirecto(true)} className="object-cover" />
  );
}
