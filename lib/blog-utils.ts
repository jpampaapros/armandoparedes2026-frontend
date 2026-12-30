import type { BlogPost, WPCategory, WPPost } from "@/lib/types";

export const HIDDEN_BLOG_CATEGORY_SLUGS = ["sin-categoria", "uncategorized"];

export function decodeHtmlEntities(text: string) {
  return text
    .replace(/&nbsp;/gi, " ")
    .replace(/&#160;/g, " ")
    .replace(/&hellip;/gi, "…")
    .replace(/&#8230;/g, "…")
    .replace(/&amp;/g, "&")
    .replace(/&#0?38;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const cp = Number(code);
      return cp > 0 ? String.fromCodePoint(cp) : "";
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    );
}

export function formatBlogDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatChipDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  return `${day}.${month}.${year}`;
}

export function getBlogImage(post: WPPost | BlogPost) {
  return post._embedded?.["wp:featuredmedia"]?.[0];
}

export function pickBlogCategoryFromBlogPost(post: BlogPost): string | undefined {
  const terms = post._embedded?.["wp:term"]?.flat();
  const fromCustom = terms?.find((term) => term.taxonomy === "categoria_blog")?.name;
  if (fromCustom) return decodeHtmlEntities(fromCustom);
  const fromCore = terms?.find((term) => term.taxonomy === "category")?.name;
  return fromCore ? decodeHtmlEntities(fromCore) : undefined;
}

function categoryNamesFromPost(post: WPPost): string[] {
  const terms = post._embedded?.["wp:term"]?.flat().filter((t) => t.taxonomy === "category") ?? [];
  return terms.map((t) => decodeHtmlEntities(t.name));
}

/** Categoría visible en chip: respeta filtro activo si el post la tiene. */
export function pickBlogCategoryName(
  post: WPPost,
  preferredCategoryId?: number,
  categoryById?: Map<number, WPCategory>,
): string | undefined {
  const names = categoryNamesFromPost(post);
  if (!names.length) return undefined;

  if (preferredCategoryId && categoryById) {
    const preferred = categoryById.get(preferredCategoryId);
    if (preferred) {
      const match = names.find(
        (n) => n.toLowerCase() === decodeHtmlEntities(preferred.name).toLowerCase(),
      );
      if (match) return match;
    }
  }

  return names[0];
}

export function blogChipClass(category?: string): string {
  const name = category?.toLowerCase() ?? "";
  if (name.includes("comunidad")) return "bg-[#c7272e] text-white";
  if (name.includes("arte") || name.includes("cultura")) return "bg-[#e39a00] text-[#0b0b0b]";
  if (name.includes("recomienda") || name.includes("ap ")) return "bg-[#57bee0] text-[#0b0b0b]";
  if (name.includes("barrio")) return "bg-[#bf9073] text-[#0b0b0b]";
  return "bg-[#a0b829] text-[#0b0b0b]";
}

export function blogChipLabel(category: string | undefined, date: string): string {
  const chipDate = formatChipDate(date);
  const label = category?.toUpperCase();
  if (label && chipDate) return `${label} | ${chipDate}`;
  return label || chipDate || "BLOG";
}

export function filterBlogCategories(categories: WPCategory[]): WPCategory[] {
  return categories.filter(
    (c) => c.parent === 0 && !HIDDEN_BLOG_CATEGORY_SLUGS.includes(c.slug),
  );
}

/** Posiciones en la grilla de destacados del blog (taxonomía «Orden destacados» en WP). */
export type FeaturedPostSlots = {
  /** Valor 1 — fila 1, columna principal (izquierda). */
  row1Left?: WPPost;
  /** Valor 2 — fila 1, columna lateral (derecha). */
  row1Right?: WPPost;
  /** Valor 3 — fila 2, columna principal. */
  row2Left?: WPPost;
  /** Valor 4 — fila 2, columna lateral. */
  row2Right?: WPPost;
};

function isOrdenDestacadosTaxonomy(taxonomy: string) {
  const key = taxonomy.toLowerCase().replace(/_/g, "-");
  return key.includes("orden") && key.includes("destacad");
}

/** Número 1–4 del término asignado al post, o `undefined` si no tiene. */
export function getOrdenDestacado(post: WPPost): number | undefined {
  const terms = post._embedded?.["wp:term"]?.flat() ?? [];
  const term = terms.find((t) => isOrdenDestacadosTaxonomy(t.taxonomy));
  if (!term) return undefined;
  const raw = term.slug?.trim() || term.name?.trim() || "";
  const n = Number.parseInt(raw, 10);
  return n >= 1 && n <= 4 ? n : undefined;
}

const FEATURED_SLOT_KEYS: (keyof FeaturedPostSlots)[] = [
  "row1Left",
  "row1Right",
  "row2Left",
  "row2Right",
];

const ORDEN_TO_SLOT: Record<number, keyof FeaturedPostSlots> = {
  1: "row1Left",
  2: "row1Right",
  3: "row2Left",
  4: "row2Right",
};

/** Asigna sticky posts a sus celdas según taxonomía; huecos con el resto (orden por fecha del fetch). */
export function buildFeaturedSlots(posts: WPPost[]): FeaturedPostSlots {
  const slots: FeaturedPostSlots = {};
  const unassigned: WPPost[] = [];

  for (const post of posts) {
    const orden = getOrdenDestacado(post);
    const key = orden ? ORDEN_TO_SLOT[orden] : undefined;
    if (key && !slots[key]) slots[key] = post;
    else unassigned.push(post);
  }

  for (const key of FEATURED_SLOT_KEYS) {
    if (!slots[key] && unassigned.length > 0) {
      slots[key] = unassigned.shift();
    }
  }

  return slots;
}

/**
 * Orden interno del layout: [fila1 izq, fila2 izq, fila1 der, fila2 der]
 * (compatible con la grilla actual de `BlogFeaturedSection`).
 */
export function featuredPostsLayoutOrder(slots: FeaturedPostSlots): WPPost[] {
  return [slots.row1Left, slots.row2Left, slots.row1Right, slots.row2Right].filter(
    (post): post is WPPost => Boolean(post),
  );
}