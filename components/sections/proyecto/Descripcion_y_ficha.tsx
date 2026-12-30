import { SmartLink } from "@/components/SmartLink";
import type { ACFImage, ACFLink } from "@/lib/types";
import { normalizeAcfColor, stripHtml } from "@/lib/utils";
import styles from "./Descripcion_y_ficha.module.css";
import { FichaIconoSubido } from "./FichaIconoSubido";
import { iconMaskStyle } from "./ficha-icon-mask";

const ICON_SPRITE = "/icons/ficha-iconos.webp";

const SPRITE_RECORTES = {
  direccion: { left: "-5.57%", top: "-7.38%", width: "213.21%", height: "210.69%" },
  pisos: { left: "-100.39%", top: "0", width: "200.39%", height: "200.39%" },
  area: { left: "0", top: "-100.39%", width: "200.39%", height: "200.39%" },
  dormitorios: { left: "-112.65%", top: "-109.69%", width: "216.95%", height: "216.95%" },
} as const;

type SpriteKey = keyof typeof SPRITE_RECORTES;

/** Icono teñido vía CSS mask (mismo origen: sprite local o blob del CMS en el cliente). */
function FichaMaskedIcon({
  maskUrl,
  recorte,
  color,
}: {
  maskUrl: string;
  recorte?: (typeof SPRITE_RECORTES)[SpriteKey];
  color: string;
}) {
  const variables = iconMaskStyle(color, maskUrl);

  if (recorte) {
    return (
      <span aria-hidden className={styles.iconSlot}>
        <span className={styles.iconMaskSpriteWrap}>
          <span className={styles.iconMaskSprite} style={{ ...variables, ...recorte }} />
        </span>
      </span>
    );
  }

  return (
    <span aria-hidden className={styles.iconSlot}>
      <span className={styles.iconMaskUpload} style={variables} />
    </span>
  );
}

/** Íconos por defecto del diseño (lámina ficha-iconos.webp). */
function FichaSpriteIcon({ name, color }: { name: SpriteKey; color: string }) {
  return <FichaMaskedIcon maskUrl={ICON_SPRITE} recorte={SPRITE_RECORTES[name]} color={color} />;
}

/** CMS: PNG personalizado (cliente). Sin URL: sprite por campo. */
function FichaIconCell({
  icono,
  fallback,
  iconColor,
}: {
  icono?: ACFImage;
  fallback: SpriteKey;
  iconColor: string;
}) {
  if (icono?.url) {
    return <FichaIconoSubido url={icono.url} color={iconColor} />;
  }
  return <FichaSpriteIcon name={fallback} color={iconColor} />;
}

function FichaRow({
  icono,
  fallback,
  texto,
  borderColor,
  iconColor,
  isLast,
}: {
  icono?: ACFImage;
  fallback: SpriteKey;
  texto?: string;
  borderColor: string;
  iconColor: string;
  isLast: boolean;
}) {
  const value = texto?.trim();
  if (!value) return null;
  return (
    <li
      className="flex items-center gap-25 py-5 md:py-3"
      style={{
        borderColor,
        borderStyle: "solid",
        borderTopWidth: 1,
        borderBottomWidth: isLast ? 1 : 0,
        borderLeftWidth: 0,
        borderRightWidth: 0,
      }}
    >
      <FichaIconCell icono={icono} fallback={fallback} iconColor={iconColor} />
      <span className="min-w-0 font-poppins text-15 font-light leading-20 md:py-16 md:text-17 md:leading-22">
        {value}
      </span>
    </li>
  );
}

export type DescripcionYFichaDescripcion = {
  titulo?: string;
  descripcion?: string;
};

export type DescripcionYFichaFicha = {
  titulo?: string;
  color_fondo?: string;
  color_titulo?: string;
  color_iconos?: string;
  color_botones?: string;
  color_texto_botones?: string;
  direccion?: string;
  pisos?: string;
  area?: string;
  dormitorios?: string;
  brochure?: ACFLink;
  icono_direccion?: ACFImage;
  icono_pisos?: ACFImage;
  icono_area?: ACFImage;
  icono_dormitorios?: ACFImage;
};

export function hasDescripcionProyectoContent(section: {
  titulo?: string;
  descripcion?: string;
}): boolean {
  const titulo = section.titulo?.trim();
  const descripcion = stripHtml(section.descripcion ?? "").trim();
  return Boolean(titulo && descripcion);
}

export function hasFichaTecnicaContent(section: {
  direccion?: string;
  pisos?: string;
  area?: string;
  dormitorios?: string;
  brochure?: ACFLink;
}): boolean {
  const hasRow = [section.direccion, section.pisos, section.area, section.dormitorios].some(
    (value) => value?.trim(),
  );
  return Boolean(hasRow || section.brochure?.url?.trim());
}

type Descripcion_y_fichaProps = {
  descripcion?: DescripcionYFichaDescripcion;
  ficha?: DescripcionYFichaFicha;
  ocultar_en_movil?: boolean;
};

export function Descripcion_y_ficha({
  descripcion,
  ficha,
  ocultar_en_movil = false,
}: Descripcion_y_fichaProps) {
  const tituloDescripcion = descripcion?.titulo?.trim();
  const htmlDescripcion = descripcion?.descripcion?.trim();
  const tituloFicha = ficha?.titulo?.trim() || "Ficha Técnica";
  const fondo = ficha?.color_fondo?.trim() || "#bf9073";
  const textColor = normalizeAcfColor(ficha?.color_titulo) || "#ffffff";
  // Si `color_iconos` viene vacío, los íconos heredan el color del título.
  const iconColor = normalizeAcfColor(ficha?.color_iconos) ?? textColor;
  const buttonBackground = normalizeAcfColor(ficha?.color_botones);
  const buttonTextColor = normalizeAcfColor(ficha?.color_texto_botones) ?? "#0b0b0b";
  const borderRows = "rgb(0 0 0 / 35%)";

  const filas = [
    {
      texto: ficha?.direccion,
      icono: ficha?.icono_direccion,
      fallback: "direccion" as const,
    },
    { texto: ficha?.pisos, icono: ficha?.icono_pisos, fallback: "pisos" as const },
    { texto: ficha?.area, icono: ficha?.icono_area, fallback: "area" as const },
    {
      texto: ficha?.dormitorios,
      icono: ficha?.icono_dormitorios,
      fallback: "dormitorios" as const,
    },
  ].filter((row) => row.texto?.trim());

  const descripcionOk = Boolean(
    tituloDescripcion && stripHtml(htmlDescripcion ?? "").trim(),
  );
  const fichaOk = Boolean(ficha && (filas.length > 0 || ficha.brochure?.url?.trim()));
  if (!descripcionOk || !fichaOk) return null;

  const tituloPlano = tituloDescripcion ? stripHtml(tituloDescripcion) : "";

  return (
    <section
      data-layout="descripcion_y_ficha"
      className={`w-full ${ocultar_en_movil ? "hidden md:block" : ""}`}
      style={{ backgroundColor: fondo }}
    >
      <div
        className="mx-auto flex w-full max-w-1440 flex-col items-start justify-between gap-36 px-24 pb-32 pt-48 md:flex-row md:gap-24 md:px-60 md:py-100"
        style={{ color: textColor }}
      >
        {descripcionOk ? (
          <div className="flex w-full max-w-524 flex-col gap-16 md:w-524 md:shrink-0">
            {tituloDescripcion ? (
              <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-58">
                {hasTitleMarkup(tituloDescripcion) ? (
                  <span dangerouslySetInnerHTML={{ __html: tituloDescripcion }} />
                ) : (
                  tituloPlano
                )}
              </h2>
            ) : null}
            {tituloDescripcion ? (
              <hr className="m-0 w-full border-0 border-t border-solid border-white opacity-80" />
            ) : null}
            {htmlDescripcion ? (
              <div
                className="font-poppins text-15 font-light leading-20 md:text-17 md:leading-22 [&_*]:text-inherit [&_a]:underline [&_p]:m-0 [&_p]:font-light [&_p+p]:mt-12"
                dangerouslySetInnerHTML={{ __html: htmlDescripcion }}
              />
            ) : null}
          </div>
        ) : null}

        {fichaOk ? (
          <div className="flex w-full max-w-526 flex-col gap-36 md:gap-48 md:w-526 md:shrink-0">
            {filas.length > 0 ? (
              <div className="flex w-full flex-col gap-14">
                <h3 className="m-0 font-poppins text-17 font-bold leading-22 md:text-24 md:leading-29">
                  {tituloFicha}
                </h3>
                <ul className="m-0 flex list-none flex-col p-0">
                  {filas.map((row, index) => (
                    <FichaRow
                      key={row.fallback}
                      icono={row.icono}
                      fallback={row.fallback}
                      texto={row.texto}
                      borderColor={borderRows}
                      iconColor={iconColor}
                      isLast={index === filas.length - 1}
                    />
                  ))}
                </ul>
              </div>
            ) : null}

            {ficha?.brochure?.url ? (
              <SmartLink
                link={ficha.brochure}
                className="flex w-full items-center justify-center gap-6 rounded-4 bg-[#f9f9f9] px-21 py-13 font-poppins text-17 font-light leading-22 transition-opacity hover:opacity-90"
                style={{
                  color: buttonTextColor,
                  ...(buttonBackground ? { backgroundColor: buttonBackground } : {}),
                }}
              >
                {ficha.brochure.title?.trim() || "Descargar brochure"}
                <svg
                  aria-hidden
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="size-20 shrink-0"
                >
                  <path
                    d="M9.99999 13.333L5.83333 9.16634L6.99999 7.95801L9.16666 10.1247V3.33301H10.8333V10.1247L13 7.95801L14.1667 9.16634L9.99999 13.333ZM4.99999 16.6663C4.54166 16.6663 4.1493 16.5031 3.82291 16.1768C3.49652 15.8504 3.33333 15.458 3.33333 14.9997V12.4997H4.99999V14.9997H15V12.4997H16.6667V14.9997C16.6667 15.458 16.5035 15.8504 16.1771 16.1768C15.8507 16.5031 15.4583 16.6663 15 16.6663H4.99999Z"
                    fill="currentColor"
                  />
                </svg>
              </SmartLink>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function hasTitleMarkup(value: string) {
  return /<\/?[a-z][^>]*>/i.test(value);
}