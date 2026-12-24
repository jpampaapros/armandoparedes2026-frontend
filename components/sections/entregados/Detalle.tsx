import Image from "next/image";
import { DetalleSlider } from "@/components/sections/entregados/DetalleSlider";
import { SmartLink } from "@/components/SmartLink";
import type { ACFImage, ACFLink } from "@/lib/types";
import { stripHtml } from "@/lib/utils";

const ICONOS = "/icons/ficha-iconos.webp";
const CALENDARIO = "/icons/ficha-calendario.webp";

/** Recorte de cada ícono dentro de su lámina, con los valores de Figma. */
const RECORTES = {
  direccion: { src: ICONOS, left: "-5.57%", top: "-7.38%", width: "213.21%", height: "210.69%" },
  pisos: { src: ICONOS, left: "-100.39%", top: "0", width: "200.39%", height: "200.39%" },
  area: { src: ICONOS, left: "0", top: "-100.39%", width: "200.39%", height: "200.39%" },
  dormitorios: { src: ICONOS, left: "-112.65%", top: "-109.69%", width: "216.95%", height: "216.95%" },
  fecha: { src: CALENDARIO, left: "-18.1%", top: "-17.5%", width: "135.14%", height: "135.14%" },
};

/** En móvil el diseño amplía el plano del área ~1.21 veces, sin cambiar el tamaño de su caja. */
const AJUSTE_MOVIL: Partial<Record<keyof typeof RECORTES, string>> = {
  area: "max-md:origin-[58.7%_35.1%] max-md:scale-[1.214]",
};

type IconoFicha = keyof typeof RECORTES;

/** Se pinta como máscara para que tome el color del texto del panel. */
function FichaIcon({ name }: { name: IconoFicha }) {
  const { src, ...recorte } = RECORTES[name];
  const mask = `url(${src}) 0 0 / 100% 100% no-repeat`;

  return (
    <span aria-hidden="true" className="relative block size-38 shrink-0 overflow-hidden md:size-40">
      <span className={`absolute inset-0 ${AJUSTE_MOVIL[name] ?? ""}`}>
        <span
          className="absolute bg-current"
          style={{ ...recorte, mask, WebkitMask: mask }}
        />
      </span>
    </span>
  );
}

/** El blanco del diseño no se lee sobre los colores claros del CMS (contraste menor a 3:1). */
function needsDarkText(hex: string): boolean {
  const match = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  if (!match) return false;
  const [r, g, b] = match.slice(1).map((channel) => {
    const value = parseInt(channel, 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (luminance + 0.05) < 3;
}

type DetalleProps = {
  titulo: string;
  ano?: string;
  distrito?: string;
  descripcion?: string;
  imagenes: ACFImage[];
  ficha?: Partial<Record<IconoFicha, string>>;
  brochure?: ACFLink;
  color_fondo?: string;
};

export function Detalle({
  titulo,
  ano,
  distrito,
  descripcion,
  imagenes,
  ficha = {},
  brochure,
  color_fondo,
}: DetalleProps) {
  const area = stripHtml(ficha.area);
  const dormitorios = stripHtml(ficha.dormitorios);
  const items: { name: IconoFicha; value: string }[] = [
    { name: "direccion" as const, value: stripHtml(ficha.direccion) },
    { name: "pisos" as const, value: stripHtml(ficha.pisos) },
    { name: "area" as const, value: area },
    // Varios proyectos repiten en dormitorios el mismo texto del área.
    { name: "dormitorios" as const, value: dormitorios === area ? "" : dormitorios },
    { name: "fecha" as const, value: stripHtml(ficha.fecha).replace(/\.$/, "") },
  ].filter(({ value }) => value && value !== "-");

  const fondo = color_fondo || "#1d1d1b";

  // Medidas de móvil pasadas del frame de 440 de Figma a la base de 414 del proyecto.
  return (
    <section
      data-section="detalle"
      className="grid grid-cols-1 bg-white font-poppins md:gap-12 md:px-12 md:pt-12 md:grid-cols-[minmax(0,684fr)_minmax(0,720fr)]"
    >
      <div className="relative h-480 overflow-hidden bg-light-gray md:h-auto md:min-h-914">
        {imagenes.length > 0 && <DetalleSlider imagenes={imagenes} />}
      </div>

      <div
        className={`flex flex-col justify-center gap-34 px-23 py-30 md:gap-48 md:py-60 md:pl-40 md:pr-60 ${
          needsDarkText(fondo) ? "text-near-black" : "text-white"
        }`}
        style={{ backgroundColor: fondo }}
      >
        <div className="flex flex-col gap-8 text-16 font-light leading-21 md:text-17 md:leading-22">
          {ano && <p className="m-0 font-light">{ano}</p>}
          <h1 className="m-0 font-libre-bodoni text-36 font-bold leading-40 md:text-50 md:leading-58">
            {titulo}
          </h1>
          {distrito && <p className="m-0 font-light">{distrito}</p>}
        </div>

        {descripcion && (
          <div
            className="text-14 font-light leading-19 md:max-w-509 md:text-17 md:leading-22 [&_p]:m-0 [&_p]:font-light"
            dangerouslySetInnerHTML={{ __html: descripcion }}
          />
        )}

        {items.length > 0 && (
          <div className="flex flex-col gap-13 md:gap-14">
            <h2 className="m-0 text-16 font-bold leading-21 md:text-24 md:leading-29">Ficha Técnica</h2>
            <ul className="m-0 list-none border-0 border-t border-solid border-current/25 p-0">
              {items.map(({ name, value }) => (
                <li
                  key={name}
                  className="flex items-center gap-24 border-0 md:gap-25 border-b border-solid border-current/25"
                >
                  <FichaIcon name={name} />
                  <span className="min-w-0 py-9 text-14 font-light leading-19 md:text-17 md:leading-22">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Por ahora solo está en el diseño móvil. */}
        <SmartLink
          link={brochure || undefined}
          className="flex items-center justify-center gap-6 rounded-4 bg-[#f9f9f9] px-20 py-12 text-16 font-light leading-21 text-black transition-opacity hover:opacity-90 md:hidden"
        >
          Descargar brochure
          <Image src="/icons/download.svg" alt="" width={20} height={20} className="size-19" />
        </SmartLink>
      </div>
    </section>
  );
}
