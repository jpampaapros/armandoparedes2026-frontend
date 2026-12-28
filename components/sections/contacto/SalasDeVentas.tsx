"use client";

import Image from "next/image";
import { useState } from "react";
import type { ACFImage, ACFLink, ContactoSalaCard } from "@/lib/types";

type SalasDeVentasProps = {
  titulo?: string;
  cards: ContactoSalaCard[];
};

export function SalasDeVentas({ titulo = "Visítanos en nuestras salas de ventas", cards }: SalasDeVentasProps) {
  return (
    <div>
      <h2 className="m-0 font-libre-bodoni text-26 font-normal leading-29 md:text-36 md:leading-40 text-[#0b0b0b]">{titulo}</h2>
      {cards.length > 0 && (
        <div className="mt-24 grid grid-cols-1 gap-40 md:mt-20 md:grid-cols-2 md:gap-x-12">
          {cards.map((card, index) => <SalaCard key={`${card.titulo}-${index}`} {...card} />)}
        </div>
      )}
    </div>
  );
}

/** Agrupa los celulares de 9 dígitos: 952279852 → 952 279 852. */
function formatTelefono(telefono: string) {
  return telefono.trim().replace(/^(\d{3})(\d{3})(\d{3})$/, "$1 $2 $3");
}

function SalaCard({ titulo, telefono, direccion, horario, google_maps, waze, imagen }: ContactoSalaCard) {
  const mapas = [
    { link: google_maps, label: "Ir con Google Maps" },
    { link: waze, label: "Ir con Waze" },
  ].filter(({ link }) => tieneDestino(link));

  return (
    <article className="flex min-w-0 flex-col gap-20">
      <div className="relative h-317 w-full md:h-530">
        {imagen && <SalaImagen imagen={imagen} alt={imagen.alt || titulo || ""} />}
      </div>
      <div className="flex flex-col gap-8 border-0 border-t border-solid border-[#868686] pt-8 text-[#383838]">
        {titulo && <h3 className="m-0 font-poppins text-17 font-bold leading-22 md:text-24 md:leading-29">{titulo}</h3>}
        <ul className="m-0 flex list-none flex-col gap-8 p-0 font-poppins text-15 font-light leading-20 md:flex-row md:gap-12">
          {telefono && (
            <InfoItem icon="telefono">
              <a href={`tel:${telefono.replace(/\s+/g, "")}`} className="text-inherit hover:underline">{formatTelefono(telefono)}</a>
            </InfoItem>
          )}
          {direccion && <InfoItem icon="ubicacion">{direccion}</InfoItem>}
          {horario && <InfoItem icon="horario">{horario}</InfoItem>}
        </ul>
        {mapas.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-6">
            {mapas.map(({ link, label }) => <MapLink key={label} link={link} label={label} />)}
          </div>
        )}
      </div>
    </article>
  );
}

function SalaImagen({ imagen, alt }: { imagen: ACFImage; alt: string }) {
  // Recorte de WP antes que el original: el optimizador de Next corta la descarga externa a
  // los 7s y los originales de varios MB terminan en 500 (mismo criterio que ProjectCard).
  const src = [imagen.sizes?.large, imagen.sizes?.medium_large, imagen.url].find((s): s is string => typeof s === "string" && s !== "");
  // Si aun así el optimizador falla, el navegador la descarga directo, sin ese límite.
  const [directo, setDirecto] = useState(false);
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(min-width: 768px) 45vw, 100vw"
      unoptimized={directo}
      onError={() => setDirecto(true)}
      className="object-cover"
    />
  );
}

/** Íconos dibujados del diseño; el de ubicación es blanco y se invierte contra el fondo claro. */
const ICONOS = {
  telefono: { src: "/images/contacto/icono-telefono.webp", width: 26, className: "w-26 mix-blend-multiply" },
  ubicacion: { src: "/images/contacto/icono-ubicacion.webp", width: 30, className: "w-30 mix-blend-difference" },
  horario: { src: "/images/contacto/icono-horario.webp", width: 31, className: "w-31 mix-blend-multiply" },
};

function InfoItem({ icon, children }: { icon: keyof typeof ICONOS; children: React.ReactNode }) {
  const { src, width, className } = ICONOS[icon];
  return (
    <li className="flex min-w-0 items-center gap-12 md:flex-1 md:items-start">
      <Image unoptimized src={src} alt="" width={width} height={30} className={`h-30 shrink-0 ${className}`} />
      <span className="min-w-0 md:pt-5">{children}</span>
    </li>
  );
}

/** En WordPress el enlace puede venir vacío o como "#" mientras no se carga la dirección real. */
function tieneDestino(link?: ACFLink | false): link is ACFLink {
  return Boolean(link && link.url && link.url !== "#");
}

function MapLink({ link, label }: { link?: ACFLink | false; label: string }) {
  if (!tieneDestino(link)) return null;
  return (
    <a
      href={link.url}
      target={link.target || "_blank"}
      rel="noopener noreferrer"
      className="flex h-34 items-center justify-center rounded-4 border border-solid border-[#727272] px-13 font-poppins text-13 font-light leading-18 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b]/5"
    >
      {label}
    </a>
  );
}
