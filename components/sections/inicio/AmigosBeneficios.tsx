import Image from "next/image";
import { SmartLink } from "@/components/SmartLink";
import type { ACFImage, ACFLink } from "@/lib/types";
import { resolveAcfMediaUrl } from "@/lib/utils";
import styles from "./AmigosBeneficios.module.css";

type AmigosBeneficiosProps = {
  titulo?: string;
  descripcion?: string;
  fondo?: string | ACFImage | false | null;
  boton?: ACFLink;
  color_fondo?: string;
  ocultar_en_movil?: boolean;
};

export function AmigosBeneficios({
  titulo,
  descripcion,
  boton,
  color_fondo,
  fondo,
  ocultar_en_movil = false,
}: AmigosBeneficiosProps) {
  const title = titulo?.trim() || "falta texto";
  const backgroundUrl = resolveAcfMediaUrl(fondo);
  /** Mismo fondo que “Proyectos entregados”; no usar `color_fondo` (puede ser oscuro y mancha el fade). */
  const blendTop = "#f9f9f9";
  const blendBottom = "#eee";

  return (
    <section
      className={`relative w-full overflow-hidden ${ocultar_en_movil ? "hidden md:block" : ""}`}
      style={{
        backgroundColor: color_fondo?.trim() || blendTop,
        backgroundImage: `linear-gradient(180deg, ${blendTop} 0%, ${blendBottom} 100%)`,
      }}
    >
      <div className="relative mx-auto h-600 w-full md:h-820">
        {backgroundUrl ? (
          <div className={styles.fondoImagen} aria-hidden>
            <Image
              src={backgroundUrl}
              alt=""
              fill
              className="object-cover object-top"
              sizes="100vw"
              priority
            />
          </div>
        ) : (
          <div className={`${styles.fondoImagen} bg-[#d4e8f5]`} aria-hidden />
        )}

        <div className="absolute left-1/2 top-[calc(50%+22*var(--fx))] z-10 flex w-full max-w-900 -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-20 px-24 text-center md:gap-20">
          <h2
            className="m-0 font-libre-bodoni text-38 font-bold leading-[1.1] text-[#0B0B0B] md:text-70 md:leading-76"
            dangerouslySetInnerHTML={{ __html: title }}
          />

          <div className="flex flex-col items-center gap-24">
            {descripcion ? (
              <div
                className="font-poppins text-20 font-medium leading-[1.2] text-black [&_p]:m-0 md:text-24 md:leading-29"
                dangerouslySetInnerHTML={{ __html: descripcion }}
              />
            ) : (
              <p className="m-0 font-poppins text-20 font-medium leading-[1.2] text-black md:text-24 md:leading-29">
                falta texto
              </p>
            )}

            {boton ? (
              <SmartLink
                link={boton}
                className="inline-flex items-center justify-center rounded-4 bg-[#0B0B0B] px-21 py-13 font-poppins text-17 font-light leading-22 text-white transition-opacity hover:opacity-90"
              />
            ) : (
              <span className="inline-flex items-center justify-center rounded-4 border border-dashed border-[#727272] px-21 py-13 font-poppins text-17 font-light text-[#555555]">
                falta texto
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}