import Image from "next/image";
import type { ACFImage } from "@/lib/types";

type HeroProyectosProps = {
  titulo?: string;
  imagen?: ACFImage;
  /** URL del video de fondo (ACF `video`, string). Si existe, tiene prioridad sobre `imagen`. */
  video?: string;
  dataSection?: string;
  /** Banner listado «Proyectos en venta» (Figma móvil `20147:22634`, desktop `740px`). */
  proyectosEnVentaBanner?: boolean;
};

function plainTextFromHtml(html = ""): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export function HeroProyectos({
  titulo,
  imagen,
  video,
  dataSection = "hero_proyectos",
  proyectosEnVentaBanner = false,
}: HeroProyectosProps) {
  const texto = plainTextFromHtml(titulo);
  const match = texto.match(/^(.+?)\s+(Armando)$/i);
  const videoUrl = video?.trim();
  const listingTitle = proyectosEnVentaBanner;

  return (
    <section
      data-section={dataSection}
      className={`relative w-full overflow-hidden ${
        listingTitle ? "h-640 bg-[#ebb43e] md:h-740" : "h-550 md:h-600"
      }`}
    >
      {videoUrl ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={imagen?.url}
        />
      ) : imagen?.url ? (
        <Image
          src={imagen.url}
          alt={imagen.alt || texto}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0 bg-neutral-800" />
      )}

      <div
        className={`absolute inset-0 ${
          listingTitle ? "bg-black/20 md:bg-transparent" : "bg-black/50"
        }`}
      />

      <div
        className={`absolute inset-0 flex items-center px-16 ${
          listingTitle
            ? "justify-center md:justify-start md:px-72"
            : "justify-center md:px-4"
        }`}
      >
        <div
          className={`${
            listingTitle
              ? "max-w-411 text-center md:max-w-none md:text-left"
              : "max-w-232 text-center md:max-w-906"
          }`}
        >
          <h1
            className={`font-libre-bodoni ${
              listingTitle
                ? "text-70 font-bold leading-76 text-[#0b0b0b] md:text-120 md:leading-[1.05]"
                : "text-36 font-light leading-[1.2] text-white md:text-80 md:leading-[1.05]"
            }`}
          >
            {listingTitle ? (
              <span>{texto}</span>
            ) : match ? (
              <>
                <span className="font-light">{match[1]}</span>{" "}
                <span className="font-medium">{match[2]}</span>
              </>
            ) : (
              <span className="font-light">{texto}</span>
            )}
          </h1>
        </div>
      </div>
    </section>
  );
}
