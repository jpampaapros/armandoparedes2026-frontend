import Image from "next/image";
import type { ACFIndicator } from "@/lib/types";
import { CountUpNumber } from "@/components/CountUpNumber";

type EspaciosProps = {
  titulo?: string;
  subtitulo?: string;
  indicadores?: ACFIndicator[];
  ocultar_en_movil?: boolean;
};

export function Espacios({ titulo, subtitulo, indicadores, ocultar_en_movil = false }: EspaciosProps) {
  const items = indicadores?.filter(Boolean) ?? [];

  return (
    <section className={`w-full bg-white px-15 pt-52 md:px-80 md:pt-90 ${ocultar_en_movil ? "hidden md:block" : ""}`}>
      <div className="mx-auto w-full max-w-1440">
        <div className="mb-0 max-w-1296 md:mb-60">
          {subtitulo && (
            <p className="md:block hidden mb-5 font-poppins text-13 font-light uppercase tracking-[0.05em] text-near-black md:mb-27">
              {subtitulo}
            </p>
          )}
          {titulo && (
            <h2 className="md:block hidden my-0 font-libre-bodoni text-30 [&_*]:font-bold [&_*]:leading-[1.1] md:text-70" dangerouslySetInnerHTML={{ __html: titulo }} />
          )}
        </div>

        <div className="pt-32 pb-40 md:py-40 hidden md:block">
          <div className="flex flex-col md:grid md:grid-cols-3 gap-24 md:gap-10">
            {items.map((item, i) => (
              <div key={i} className={`flex items-center justify-center gap-24 md:gap-0 ${i !== items.length - 1 && ''}`}>
                <div className="flex items-center md:gap-10 border-b border-[#555555]">
                  {item.icono?.trim() ? (
                    <Image
                      src={item.icono.trim()}
                      alt=""
                      width={76}
                      height={76}
                      className="h-76 w-76 shrink-0 object-contain"
                      unoptimized
                    />
                  ) : (
                    <div className="h-76 w-76 shrink-0 bg-black" aria-hidden />
                  )}
                  <CountUpNumber
                    value={item.numero}
                    className="font-libre-bodoni text-56 font-bold leading-52 tabular-nums text-black md:text-56 md:leading-120"
                  />
                  <div className="">
                    <div className="font-poppins text-16 font-light leading-30 text-black md:text-17">
                      {item.texto}
                    </div>
                    {item.ubicacion && (
                      <div className="font-poppins text-15 font-light leading-20 text-[#555555]">
                        {item.ubicacion}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
