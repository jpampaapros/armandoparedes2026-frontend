import { ImagenAcf } from "@/components/ImagenAcf";
import type { ACFImage, ContactoBannerSection } from "@/lib/types";
import { toArray } from "@/lib/utils";

/** Tamaño de cada foto del collage según su posición; todas cuelgan del borde superior. */
const TAMANOS = [
  "h-337 w-298 md:h-358 md:w-317",
  "h-418 w-296 md:h-444 md:w-315",
  "h-456 w-308 md:h-485 md:w-327",
  "h-378 w-289 md:h-402 md:w-307",
];

const FOTOS_POR_DEFECTO: ACFImage[] = [1, 2, 3, 4].map((n) => ({ url: `/images/contacto/banner-${n}.webp` }));
const TITULO_POR_DEFECTO = "Cuéntanos qué buscas,\nel resto lo armamos juntos";
const TEXTO_POR_DEFECTO = "Escríbenos, llámanos o pasa por una sala de ventas.";

function Fotos({ fotos, className }: { fotos: ACFImage[]; className: string }) {
  return (
    <div className={`shrink-0 items-start ${className}`}>
      {fotos.map((foto, index) => (
        <div key={`${foto.url}-${index}`} className={`relative shrink-0 ${TAMANOS[index]}`}>
          <ImagenAcf imagen={foto} alt={foto.alt || ""} priority sizes="(min-width: 768px) 36vw, 125vw" />
        </div>
      ))}
    </div>
  );
}

export function BannerContacto({ fotos, titulo, texto }: Omit<ContactoBannerSection, "acf_fc_layout">) {
  const cargadas = toArray(fotos).slice(0, TAMANOS.length);
  const collage = cargadas.length > 0 ? cargadas : FOTOS_POR_DEFECTO;
  const lineas = (titulo?.trim() || TITULO_POR_DEFECTO).split(/\r?\n/).filter((linea) => linea.trim());

  return (
    // En desktop el margen negativo mete las fotos debajo del header fijo, como en el diseño.
    <section data-layout="banner_contacto" className="w-full bg-[#f9f9f9] md:-mt-55">
      {/* En móvil las fotos se desplazan sin fin: la segunda copia tapa el salto al reiniciar. */}
      <div className="contacto-carrusel h-456 overflow-hidden md:h-485">
        <div className="contacto-carrusel-pista flex w-max md:mx-auto md:w-full md:max-w-1440">
          <Fotos fotos={collage} className="flex gap-11 pr-11 md:w-full md:justify-between md:gap-0 md:px-72" />
          <Fotos fotos={collage} className="contacto-carrusel-copia flex gap-11 pr-11 md:hidden" />
        </div>
      </div>
      <div className="px-16 pb-40 pt-34 text-center md:pb-50 md:pt-32">
        <h1 className="m-0 font-libre-bodoni text-35 font-bold leading-40 text-[#0b0b0b] md:text-70 md:leading-76">
          {lineas.map((linea, index) => <span key={index} className="block">{linea} </span>)}
        </h1>
        <p className="m-0 mt-15 font-poppins text-16 font-light leading-21 text-balance text-[#0b0b0b] md:mt-13 md:text-17 md:leading-22">
          {texto?.trim() || TEXTO_POR_DEFECTO}
        </p>
      </div>
    </section>
  );
}
