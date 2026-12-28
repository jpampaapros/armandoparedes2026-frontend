import Image from "next/image";

/** Fotos del collage: cada una cuelga del borde superior con su propio ancho y alto. */
const FOTOS = [
  { src: "/images/contacto/banner-1.webp", clase: "h-337 w-298 md:h-358 md:w-317" },
  { src: "/images/contacto/banner-2.webp", clase: "h-418 w-296 md:h-444 md:w-315" },
  { src: "/images/contacto/banner-3.webp", clase: "h-456 w-308 md:h-485 md:w-327" },
  { src: "/images/contacto/banner-4.webp", clase: "h-378 w-289 md:h-402 md:w-307" },
];

function Fotos({ className }: { className: string }) {
  return (
    <div className={`shrink-0 items-start ${className}`}>
      {FOTOS.map(({ src, clase }) => (
        <div key={src} className={`relative shrink-0 ${clase}`}>
          <Image src={src} alt="" fill priority sizes="(min-width: 768px) 36vw, 125vw" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

export function BannerContacto() {
  return (
    // En desktop el margen negativo mete las fotos debajo del header fijo, como en el diseño.
    <section data-layout="banner_contacto" className="w-full bg-[#f9f9f9] md:-mt-55">
      {/* En móvil las fotos se desplazan sin fin: la segunda copia tapa el salto al reiniciar. */}
      <div className="contacto-carrusel h-456 overflow-hidden md:h-485">
        <div className="contacto-carrusel-pista flex w-max md:mx-auto md:w-full md:max-w-1440">
          <Fotos className="flex gap-11 pr-11 md:w-full md:justify-between md:gap-0 md:px-72" />
          <Fotos className="contacto-carrusel-copia flex gap-11 pr-11 md:hidden" />
        </div>
      </div>
      <div className="px-16 pb-40 pt-34 text-center md:pb-50 md:pt-32">
        <h1 className="m-0 font-libre-bodoni text-35 font-bold leading-40 text-[#0b0b0b] md:text-70 md:leading-76">
          <span className="block">Cuéntanos qué buscas,</span> <span className="block">el resto lo armamos juntos</span>
        </h1>
        <p className="m-0 mt-15 font-poppins text-16 font-light leading-21 text-[#0b0b0b] md:mt-13 md:text-17 md:leading-22">
          <span className="block md:inline">Escríbenos, llámanos</span> <span className="block md:inline">o pasa por una sala de ventas.</span>
        </p>
      </div>
    </section>
  );
}
