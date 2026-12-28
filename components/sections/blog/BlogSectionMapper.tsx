import { Fragment } from "react";
import { BlogTextSection } from "./BlogTextSection";
import { BlogImageSection } from "./BlogImageSection";
import { BlogGallerySection } from "./BlogGallerySection";
import { BlogDondeSection } from "./BlogDondeSection";
import { BlogCitaSection } from "./BlogCitaSection";
import { BLOG_PLANTILLA1_DIVIDER_CLASS } from "./blog-plantilla-styles";
import type { BlogPostSection } from "@/lib/types";
import { toArray } from "@/lib/utils";

type BlogSectionMapperProps = {
  sections: BlogPostSection[];
  variant?: "default" | "plantilla1";
};

export function BlogSectionMapper({ sections, variant = "default" }: BlogSectionMapperProps) {
  const items = toArray(sections);
  const gapClass = variant === "plantilla1" ? "gap-0" : "gap-32 md:gap-48";

  return (
    <div className={`flex flex-col ${gapClass}`}>
      {items.map((section, index) => {
        const key = `${section.acf_fc_layout}-${index}`;
        const isPlantilla1 = variant === "plantilla1";
        const showDivider = isPlantilla1 && index > 0;

        let block = null;
        switch (section.acf_fc_layout) {
          case "texto":
            block = <BlogTextSection contenido={section.contenido} variant={variant} />;
            break;
          case "imagen":
            block = <BlogImageSection imagen={section.imagen} variant={variant} />;
            break;
          case "galeria":
            block = (
              <BlogGallerySection imagenes={toArray(section.imagenes)} variant={variant} />
            );
            break;
          case "donde":
            block = (
              <BlogDondeSection
                titulo={section.titulo}
                direccion={section.direccion}
                variant={variant}
              />
            );
            break;
          case "cita":
            block = <BlogCitaSection contenido={section.contenido} variant={variant} />;
            break;
          default:
            return null;
        }

        return (
          <Fragment key={key}>
            {showDivider ? (
              <hr className={`${BLOG_PLANTILLA1_DIVIDER_CLASS} mb-40 md:mb-48`} />
            ) : null}
            {block}
            {isPlantilla1 ? <span className="block h-40 md:h-48" aria-hidden /> : null}
          </Fragment>
        );
      })}
    </div>
  );
}