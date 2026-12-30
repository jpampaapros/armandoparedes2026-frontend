import type { CSSProperties } from "react";

/** Formato seguro para `mask-image` / variables CSS (`url("…")`). */
export function maskUrlCss(url: string): string {
  const escaped = url.replace(/"/g, '\\"');
  return `url("${escaped}")`;
}

/**
 * Variables que consume `Descripcion_y_ficha.module.css`:
 * el color rellena el icono y la URL define la forma de la máscara.
 */
export function iconMaskStyle(color: string, maskUrl: string): CSSProperties {
  return {
    ["--ficha-icon-color" as string]: color,
    ["--ficha-icon-mask-url" as string]: maskUrlCss(maskUrl),
  };
}