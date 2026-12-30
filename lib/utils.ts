import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { ACFImage, ACFList, ACFPostObject, Project } from "./types";

/** URL de imagen ACF (string, objeto con `url` / `source_url`, o vacío). */
export function resolveAcfMediaUrl(
  value?: string | ACFImage | false | null,
): string | undefined {
  if (value == null || value === false) return undefined;
  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed || undefined;
  }
  const url = value.url?.trim();
  if (url) return url;
  const sourceUrl = (value as { source_url?: string }).source_url?.trim();
  return sourceUrl || undefined;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function stripHtml(html?: string): string {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

/** Texto plano de un campo ACF (por si llega con etiquetas HTML). */
export function acfPlainText(value?: string | null): string | undefined {
  if (value == null) return undefined;
  const text = stripHtml(String(value)).trim();
  return text || undefined;
}

/** Campo ACF que devuelve URL o texto; vacío suele llegar como `false`, no como `""`. */
export function acfTrimmedString(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed || undefined;
}

/**
 * Normaliza colores del color picker ACF (ficha: `color_iconos`, `color_titulo`, etc.).
 * WordPress a veces envía hex sin `#` o `false` cuando está vacío.
 */
export function normalizeAcfColor(value: unknown): string | undefined {
  if (value == null || value === false) return undefined;
  const trimmed = String(value).trim();
  if (!trimmed) return undefined;
  if (/^#[\da-f]{3,8}$/i.test(trimmed)) return trimmed;
  if (/^[\da-f]{6}$/i.test(trimmed)) return `#${trimmed}`;
  if (/^rgba?\(/i.test(trimmed)) return trimmed;
  return trimmed;
}

/** Nombre del término `distrito` asignado al proyecto en WordPress. */
export function projectDistritoName(project?: Project | null): string | undefined {
  const name = project?._embedded?.["wp:term"]
    ?.flat()
    .find((term) => term.taxonomy === "distrito")
    ?.name?.trim();
  return name || undefined;
}


/**
 * Normaliza un repeater de ACF a un array real.
 *
 * ACF devuelve `false` cuando el repeater está vacío, así que ni un default de prop
 * (`= []`) ni `??` ni `?.` lo protegen: `false.map(...)` revienta el prerender con
 * "x.map is not a function" y tumba el build entero.
 */
export function toArray<T>(value: T[] | false | null | undefined): T[] {
  return Array.isArray(value) ? value : [];
}

/**
 * True/false de ACF vía REST: puede llegar como boolean, 0/1 o "0"/"1".
 * Usar para `ocultar_seccion`, `desactivar_seccion`, etc.
 */
export function isAcfTrue(value: unknown): boolean {
  return value === true || value === 1 || value === "1";
}

/**
 * Filtra una colección del REST con la selección de un campo "post object" de ACF,
 * respetando el orden en que el editor ordenó los posts.
 *
 * Sin selección devuelve la colección completa: es el comportamiento previo al campo
 * y el que siguen necesitando los grupos de ACF donde todavía no existe.
 */
export function selectByPostObject<T extends { id: number }>(
  items: T[],
  seleccion: ACFList<ACFPostObject | number> | undefined,
): T[] {
  const ids = toArray(seleccion)
    .map((entry) => (typeof entry === "number" ? entry : entry?.ID ?? entry?.id))
    .filter((id): id is number => typeof id === "number");

  if (ids.length === 0) return items;

  const byId = new Map(items.map((item) => [item.id, item]));

  return ids
    .map((id) => byId.get(id))
    .filter((item): item is T => item !== undefined);
}
