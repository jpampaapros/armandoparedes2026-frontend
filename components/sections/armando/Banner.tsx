import Image from "next/image";
import type { CSSProperties } from "react";

type Dibujo = { src: string; x: number; y: number; w: number; h: number; flip?: boolean; crece?: boolean };

/** Medidas del frame de 1440, descontando los 60 px que ocupa el header. */
const ESCRITORIO: Dibujo[] = [
  { src: "estrella-1", x: 414.5, y: 251.5, w: 35, h: 40 },
  { src: "estrella-2", x: 180.5, y: 325.5, w: 25, h: 26, crece: true },
  { src: "estrella-1", x: 1168.5, y: 453.5, w: 35, h: 40 },
  { src: "estrella-3", x: 549.5, y: 366.5, w: 25, h: 26, flip: true },
  { src: "estrella-4", x: 858.5, y: 306.5, w: 35, h: 36, flip: true },
  { src: "estrella-5", x: 1038.5, y: 340.5, w: 25, h: 27, flip: true, crece: true },
  { src: "estrella-6", x: 358.5, y: 468.5, w: 25, h: 26, flip: true, crece: true },
  { src: "estrella-7", x: 1026.5, y: 505.5, w: 25, h: 26, crece: true },
];

/** Medidas del frame de 440 de Figma pasadas a la base de 414. */
const MOVIL: Dibujo[] = [
  { src: "estrella-movil-1", x: 20.4, y: 213.3, w: 29.7, h: 28.8 },
  { src: "estrella-movil-2", x: 126.7, y: 298.9, w: 11.9, h: 12.8, flip: true, crece: true },
  { src: "estrella-movil-3", x: 263.2, y: 266.9, w: 23.1, h: 26, flip: true },
  { src: "estrella-movil-4", x: 75.9, y: 384.6, w: 24.1, h: 23.1, flip: true },
  { src: "estrella-movil-5", x: 379.8, y: 420.3, w: 12.8, h: 18.4, crece: true },
  { src: "estrella-movil-6", x: 339.1, y: 199.5, w: 14.7, h: 14.7, crece: true },
];

function caja({ x, y, w, h }: Pick<Dibujo, "x" | "y" | "w" | "h">): CSSProperties {
  return {
    left: `calc(${x} * var(--fx))`,
    top: `calc(${y} * var(--fx))`,
    width: `calc(${w} * var(--fx))`,
    height: `calc(${h} * var(--fx))`,
  };
}

function Trazo({ src, ...medidas }: Dibujo) {
  return (
    <span className="absolute block" style={caja(medidas)}>
      <Image src={`/images/armando/${src}.svg`} alt="" fill loading="eager" />
    </span>
  );
}

function Estrellas({ items }: { items: Dibujo[] }) {
  return items.map(({ src, flip, crece, ...medidas }) => (
    <span
      key={`${src}-${medidas.x}`}
      className="armando-estrella absolute block"
      style={{ ...caja(medidas), "--estrella-escala": crece ? 1.2 : 0.8 } as CSSProperties}
    >
      <Image
        src={`/images/armando/${src}.svg`}
        alt=""
        fill
        loading="eager"
        className={flip ? "-scale-x-100" : undefined}
      />
    </span>
  ));
}

/** El título se parte en dos líneas con " / ": "¿Quién es / Armando?". */
export function Banner({ titulo }: { titulo?: string }) {
  const [primera, segunda] = (titulo ?? "").split(" / ");

  return (
    <section data-section="banner" className="relative w-full overflow-hidden bg-white">
      <div className="relative mx-auto h-660 w-full max-w-1440 md:h-700">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 md:hidden">
          <Trazo src="colina-movil" x={0} y={470} w={414} h={51.4} />
          <Trazo src="muneco-movil" x={176.6} y={344} w={59.8} h={126.6} />
          <Estrellas items={MOVIL} />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          <Trazo src="colina" x={180.5} y={540.5} w={1079} h={164} />
          <Trazo src="muneco" x={676.6} y={366.5} w={82.9} h={175.2} />
          <Estrellas items={ESCRITORIO} />
          <div className="absolute inset-x-0 bottom-0 h-196 bg-gradient-to-b from-white/0 to-white to-83%" />
        </div>

        {primera && (
          <h1 className="relative m-0 px-15 pt-68 text-center text-[#000] md:pt-60">
            <span
              className={
                segunda
                  ? "block font-poppins text-28 font-normal leading-31 md:text-64 md:leading-64"
                  : "block font-libre-bodoni text-53 font-bold leading-58 md:text-86 md:leading-86"
              }
            >
              {primera}
            </span>
            {segunda && (
              <span className="block font-libre-bodoni text-53 font-bold leading-58 md:text-86 md:leading-86">
                {segunda}
              </span>
            )}
          </h1>
        )}
      </div>
    </section>
  );
}
