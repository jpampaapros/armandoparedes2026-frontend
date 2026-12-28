import { BLOG_PLANTILLA1_CITA_CLASS } from "./blog-plantilla-styles";

type BlogCitaSectionProps = {
  contenido?: string;
  variant?: "default" | "plantilla1";
};

const DEFAULT_CITA_CLASS =
  "font-poppins text-16 font-light italic leading-[1.6] text-near-black md:text-18 md:leading-[1.7] [&_p]:m-0 [&_p+p]:mt-16 [&_strong]:font-medium [&_em]:italic";

export function BlogCitaSection({ contenido, variant = "default" }: BlogCitaSectionProps) {
  if (!contenido) return null;

  const className =
    variant === "plantilla1" ? BLOG_PLANTILLA1_CITA_CLASS : DEFAULT_CITA_CLASS;

  return <div className={className} dangerouslySetInnerHTML={{ __html: contenido }} />;
}
