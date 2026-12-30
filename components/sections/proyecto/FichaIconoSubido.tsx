import { useId } from "react";
import styles from "./Descripcion_y_ficha.module.css";

type FichaIconoSubidoProps = {
  /** URL del PNG/SVG en WordPress (ACF). */
  url: string;
  /** Valor de `color_iconos` de la ficha técnica (hex exacto). */
  color: string;
};

/**
 * Icono personalizado del CMS teñido con el color ACF **exacto**.
 *
 * No usa `brightness`/`hue-rotate` (eso distorsiona el hex). El filtro SVG
 * `feFlood` pinta `color` y `feComposite` recorta con el canal alpha del PNG.
 * Funciona con URLs de WordPress porque el filtro actúa sobre el `<img>` ya dibujado.
 */
export function FichaIconoSubido({ url, color }: FichaIconoSubidoProps) {
  const filterId = `ficha-icon-${useId().replace(/:/g, "")}`;

  return (
    <span aria-hidden className={styles.iconSlot}>
      <svg className={styles.iconFilterSvg} width="0" height="0" focusable="false">
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feFlood floodColor={color} result="tint" />
          <feComposite in="tint" in2="SourceAlpha" operator="in" />
        </filter>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt=""
        className={styles.iconImgRecolor}
        style={{ filter: `url(#${filterId})` }}
      />
    </span>
  );
}
