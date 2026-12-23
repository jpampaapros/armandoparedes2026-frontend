import { DetalleSlider } from "@/components/sections/entregados/DetalleSlider";
import type { ACFImage } from "@/lib/types";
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

type IconoFicha = keyof typeof RECORTES;

/** Se pinta como máscara para que tome el color del texto del panel. */
function FichaIcon({ name }: { name: IconoFicha }) {
  const { src, ...recorte } = RECORTES[name];
  const mask = `url(${src}) 0 0 / 100% 100% no-repeat`;

  return (
    <span aria-hidden="true" className="relative block size-40 shrink-0 overflow-hidden">
      <span
        className="absolute bg-current"
        style={{ ...recorte, mask, WebkitMask: mask }}
      />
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
  color_fondo?: string;
};

export function Detalle({
  titulo,
  ano,
  distrito,
  descripcion,
  imagenes,
  ficha = {},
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

  return (
    <section
      data-section="detalle"
      className="grid grid-cols-1 gap-12 bg-white px-12 pt-12 font-poppins md:grid-cols-[minmax(0,684fr)_minmax(0,720fr)]"
    >
      <div className="relative h-480 overflow-hidden bg-light-gray md:h-auto md:min-h-914">
        {imagenes.length > 0 && <DetalleSlider imagenes={imagenes} />}
      </div>

      <div
        className={`flex flex-col justify-center gap-36 px-24 py-48 md:gap-48 md:py-60 md:pl-40 md:pr-60 ${
          needsDarkText(fondo) ? "text-near-black" : "text-white"
        }`}
        style={{ backgroundColor: fondo }}
      >
        <div className="flex flex-col gap-8 text-17 font-light leading-22">
          {ano && <p className="m-0 font-light">{ano}</p>}
          <h1 className="m-0 font-libre-bodoni text-38 font-bold leading-44 md:text-50 md:leading-58">
            {titulo}
          </h1>
          {distrito && <p className="m-0 font-light">{distrito}</p>}
        </div>

        {descripcion && (
          <div
            className="max-w-509 text-17 font-light leading-22 [&_p]:m-0 [&_p]:font-light"
            dangerouslySetInnerHTML={{ __html: descripcion }}
          />
        )}

        {items.length > 0 && (
          <div className="flex flex-col gap-14">
            <h2 className="m-0 text-24 font-bold leading-29">Ficha Técnica</h2>
            <ul className="m-0 list-none border-0 border-t border-solid border-current/25 p-0">
              {items.map(({ name, value }) => (
                <li
                  key={name}
                  className="flex items-center gap-25 border-0 border-b border-solid border-current/25"
                >
                  <FichaIcon name={name} />
                  <span className="min-w-0 py-9 text-17 font-light leading-22">{value}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
