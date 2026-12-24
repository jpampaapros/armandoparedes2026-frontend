import { CountUpNumber } from "@/components/CountUpNumber";
import type { ArmandoIndicator } from "@/lib/types";
import { cn } from "@/lib/utils";

type MiVidaProps = {
  titulo?: string;
  texto?: string;
  indicadores?: ArmandoIndicator[];
};

export function MiVida({ titulo, texto, indicadores }: MiVidaProps) {
  const items = indicadores?.filter((item) => item?.numero) ?? [];

  return (
    <section data-section="mi_vida" className="w-full bg-[#1d1d1b] text-white md:bg-[#0b0b0b]">
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-24 px-15 pb-94 pt-53 md:min-h-526 md:flex-row md:items-center md:justify-between md:gap-60 md:py-80 md:pl-80 md:pr-73">
        <div className="flex flex-col gap-17 md:w-546 md:gap-18">
          {titulo && (
            <h2
              className="m-0 text-balance font-libre-bodoni text-47 font-bold leading-53 md:text-70 md:leading-76"
              dangerouslySetInnerHTML={{ __html: titulo }}
            />
          )}
          {texto && (
            <div
              className="font-poppins text-14 font-light leading-20 md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
              dangerouslySetInnerHTML={{ __html: texto }}
            />
          )}
        </div>

        {/* Van de a dos por fila; si son impares, el último ocupa la fila completa. */}
        {items.length > 0 && (
          <ul className="m-0 grid list-none grid-cols-2 border-0 border-t border-solid border-white p-0 md:w-634 md:shrink-0">
            {items.map((item, index) => {
              const ocupaFila = index === items.length - 1 && index % 2 === 0;
              return (
                <li
                  key={index}
                  className={cn(
                    "flex min-h-105 flex-wrap content-end items-end gap-x-10 gap-y-4 border-0 border-b border-solid border-white px-15 py-12 md:min-h-110 md:flex-nowrap md:px-16 md:py-14",
                    ocupaFila && "col-span-2",
                    !ocupaFila && index % 2 === 0 && "max-md:border-r",
                  )}
                >
                  <CountUpNumber
                    value={item.numero}
                    className="whitespace-nowrap font-libre-bodoni text-45 font-bold leading-45 md:text-60 md:leading-55"
                  />
                  <span className="font-poppins text-16 font-light leading-21 md:pb-4 md:text-17 md:leading-22">
                    {item.texto}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
