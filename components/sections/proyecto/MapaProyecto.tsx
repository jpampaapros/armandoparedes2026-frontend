import Image from "next/image";
import { getGoogleMapsCoordinateUrl, getGoogleMapsEmbedUrl, parseLatLng } from "@/lib/google-maps-embed";
import type { ACFImage, ProjectMapaUbicacion } from "@/lib/types";
import { MapaIframe, MapaSeleccionProvider, UbicacionItem, VerTodos } from "./MapaSeleccion";
import { MapaUbicaciones, type MapaPunto } from "./MapaUbicaciones";

function getLogo(imagen?: ACFImage): MapaPunto["logo"] {
  if (!imagen?.url) return undefined;
  const medium = imagen.sizes?.medium;
  if (typeof medium === "string") {
    return {
      url: medium,
      width: Number(imagen.sizes?.["medium-width"]) || undefined,
      height: Number(imagen.sizes?.["medium-height"]) || undefined,
    };
  }
  return { url: imagen.url, width: imagen.width, height: imagen.height };
}

function splitUbicacionesEnColumnas(ubicaciones: ProjectMapaUbicacion[]) {
  const izquierda: ProjectMapaUbicacion[] = [];
  const derecha: ProjectMapaUbicacion[] = [];
  ubicaciones.forEach((u, index) => {
    (index % 2 === 0 ? izquierda : derecha).push(u);
  });
  return { izquierda, derecha };
}

function PlaceCard({
  ubicacion,
  borderColor,
}: {
  ubicacion: ProjectMapaUbicacion;
  borderColor: string;
}) {
  const punto = parseLatLng(ubicacion.latitud, ubicacion.longitud);
  const minutos = ubicacion.minutos?.trim();

  return (
    <UbicacionItem punto={punto} className="block w-full" underlineColor={borderColor}>
      <div
        className="flex w-full items-center gap-8 rounded-4 px-6 py-4"
        style={{
          borderColor,
          borderStyle: "solid",
          borderWidth: 1,
        }}
      >
        {ubicacion.icono?.url ? (
          <span className="relative block h-30 w-24 shrink-0">
            <Image
              src={ubicacion.icono.url}
              alt={ubicacion.icono.alt || ""}
              fill
              className="object-contain object-left"
              unoptimized
            />
          </span>
        ) : (
          <span className="block h-30 w-24 shrink-0" aria-hidden />
        )}
        <div className="min-w-0 flex-1 font-poppins text-13 leading-18 text-white">
          {ubicacion.nombre?.trim() ? (
            <p className="m-0 font-light group-aria-pressed:font-bold">
              {ubicacion.nombre.trim()}
            </p>
          ) : null}
          {minutos ? <p className="m-0 font-light">{minutos}</p> : null}
        </div>
      </div>
    </UbicacionItem>
  );
}

function ColumnaUbicaciones({
  items,
  borderColor,
}: {
  items: ProjectMapaUbicacion[];
  borderColor: string;
}) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-8">
      {items.map((u, index) => (
        <PlaceCard key={`${u.nombre}-${index}`} ubicacion={u} borderColor={borderColor} />
      ))}
    </div>
  );
}

type MapaProyectoProps = {
  titulo?: string;
  google_maps?: string;
  imagen?: ACFImage;
  latitud?: number | string;
  longitud?: number | string;
  ubicaciones?: ProjectMapaUbicacion[];
  color_tarjeta?: string;
  color_box_alrededores?: string;
  ocultar_en_movil?: boolean;
  color_de_pin?: string;
  color_hover_de_pin?: string;
};

export function MapaProyecto({
  titulo,
  google_maps,
  imagen,
  latitud,
  longitud,
  ubicaciones = [],
  color_tarjeta,
  color_box_alrededores,
  ocultar_en_movil = false,
  color_de_pin,
  color_hover_de_pin,
}: MapaProyectoProps) {
  const proyecto = parseLatLng(latitud, longitud);
  const puntos: MapaPunto[] = [
    ...(proyecto
      ? [
          {
            ...proyecto,
            nombre: imagen?.alt || "Ubicación del proyecto",
            principal: true,
            logo: getLogo(imagen),
          },
        ]
      : []),
    ...ubicaciones.flatMap((u) => {
      const punto = parseLatLng(u.latitud, u.longitud);
      return punto ? [{ ...punto, nombre: u.nombre, icono: u.icono?.url }] : [];
    }),
  ];
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const mapUrl = getGoogleMapsCoordinateUrl(latitud, longitud) ?? getGoogleMapsEmbedUrl(google_maps);
  const panelBg = color_tarjeta?.trim() || "#bf9073";
  const cardBorder = color_box_alrededores?.trim() || "#d9b198";
  const heading = titulo?.trim() || "A un paso de:";
  const { izquierda, derecha } = splitUbicacionesEnColumnas(ubicaciones);

  return (
    <section
      data-layout="mapa"
      className={`w-full ${ocultar_en_movil ? "hidden md:flex" : "flex"} flex-col-reverse md:h-606 md:flex-row`}
    >
      <MapaSeleccionProvider>
        <aside
          className="flex w-full shrink-0 flex-col gap-32 px-24 pt-32 pb-65 md:w-512 md:justify-center md:gap-24 md:px-72 md:py-48"
          style={{ backgroundColor: panelBg }}
        >
          <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-58 text-white">
            {heading}
          </h2>

          {ubicaciones.length > 0 ? (
            <div className="flex w-full max-w-415 gap-8">
              <ColumnaUbicaciones items={izquierda} borderColor={cardBorder} />
              <ColumnaUbicaciones items={derecha} borderColor={cardBorder} />
            </div>
          ) : null}

          {ubicaciones.length > 0 ? <VerTodos variant="button" className="self-start" /> : null}
        </aside>

        <div className="relative h-440 w-full md:h-606 md:min-h-0 md:flex-1">
          {apiKey && puntos.length > 0 ? (
            <MapaUbicaciones
              apiKey={apiKey}
              puntos={puntos}
              titulo={titulo}
              color_de_pin={color_de_pin}
              color_hover_de_pin={color_hover_de_pin}
            />
          ) : mapUrl ? (
            <MapaIframe src={mapUrl} title={titulo || "Ubicación del proyecto en Google Maps"} />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-neutral-200 px-24 text-center font-poppins text-16 text-near-black">
              Ubicación próximamente disponible
            </div>
          )}
        </div>
      </MapaSeleccionProvider>
    </section>
  );
}