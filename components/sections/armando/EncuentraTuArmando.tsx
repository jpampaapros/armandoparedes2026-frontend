import { SmartLink } from "@/components/SmartLink";
import type { ACFLink } from "@/lib/types";

type EncuentraTuArmandoProps = {
  titulo?: string;
  texto?: string;
  boton?: ACFLink;
};

export function EncuentraTuArmando({ titulo, texto, boton }: EncuentraTuArmandoProps) {
  return (
    <section data-section="encuentra_tu_armando" className="w-full bg-[#f9f9f9]">
      <div className="mx-auto flex max-w-1440 flex-col items-center gap-24 px-15 py-80 text-center md:gap-32 md:px-80 md:py-120">
        {titulo && (
          <h2 className="m-0 font-libre-bodoni text-36 font-bold leading-40 text-[#0b0b0b] md:text-70 md:leading-76">
            {titulo}
          </h2>
        )}
        {texto && (
          <div
            className="max-w-628 font-poppins text-14 font-light leading-20 text-[#555] md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
            dangerouslySetInnerHTML={{ __html: texto }}
          />
        )}
        {boton?.url && (
          <SmartLink
            link={boton}
            className="inline-flex items-center justify-center rounded-4 bg-[#0b0b0b] px-21 py-13 font-poppins text-16 font-light leading-21 text-white transition-opacity hover:opacity-90 md:text-17 md:leading-22"
          />
        )}
      </div>
    </section>
  );
}
