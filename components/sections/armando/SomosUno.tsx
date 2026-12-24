import Image from "next/image";
import type { ACFImage } from "@/lib/types";

type SomosUnoProps = {
  titulo?: string;
  texto?: string;
  imagen_primaria?: ACFImage | false;
};

export function SomosUno({ titulo, texto, imagen_primaria }: SomosUnoProps) {
  const imagen = imagen_primaria || undefined;

  return (
    <section
      data-section="somos_uno"
      className="relative w-full overflow-hidden bg-[#f5f8f8] pb-53 md:min-h-820 md:bg-[#fefdfd] md:pb-0"
    >
      <div className="relative z-10 mx-auto w-full max-w-1440 px-15 pt-53 md:px-80 md:pt-118">
        <div className="flex max-w-300 flex-col gap-17 md:max-w-628 md:gap-24">
          {titulo && (
            <h2
              className="m-0 font-libre-bodoni text-36 font-bold leading-40 text-[#0b0b0b] md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {texto && (
            <div
              className="font-poppins text-14 font-light leading-19 text-[#555] md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
              dangerouslySetInnerHTML={{ __html: texto }}
            />
          )}
        </div>
      </div>

      {/* El velo funde el borde de la imagen con el fondo, tanto en la acuarela como en una foto. */}
      {imagen?.url && (
        <div className="relative -mt-105 h-591 w-full md:absolute md:bottom-0 md:right-0 md:mt-0 md:h-813 md:w-1084">
          <Image
            src={imagen.url}
            alt={imagen.alt || ""}
            fill
            sizes="(max-width: 767px) 190vw, 1084px"
            className="object-cover object-[14%_50%] md:object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f5f8f8] to-[#f5f8f8]/0 to-30% md:bg-gradient-to-r md:from-[#fefdfd] md:from-15% md:to-[#fefdfd]/0 md:to-60%" />
        </div>
      )}
    </section>
  );
}
