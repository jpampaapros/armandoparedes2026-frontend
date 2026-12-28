import { BLOG_PLANTILLA1_TEXT_CLASS } from "./blog-plantilla-styles";

type BlogTextSectionProps = {
  contenido?: string;
  variant?: "default" | "plantilla1";
};

const DEFAULT_TEXT_CLASS =
  "min-w-0 max-w-full font-poppins text-16 font-normal leading-[1.6] text-near-black md:text-18 md:leading-[1.7] [&_p]:m-0 [&_p+p]:mt-16 [&_ul]:mt-16 [&_ul]:list-disc [&_ul]:pl-24 [&_ol]:mt-16 [&_ol]:list-decimal [&_ol]:pl-24 [&_li]:mb-8 [&_strong]:font-semibold [&_em]:italic [&_a]:text-peach [&_a]:underline [&_img]:mx-auto [&_img]:block [&_img]:h-auto [&_img]:max-w-full [&_figure]:mx-auto [&_figure]:max-w-full [&_figure]:overflow-hidden";

export function BlogTextSection({ contenido, variant = "default" }: BlogTextSectionProps) {
  if (!contenido) return null;

  const className = variant === "plantilla1" ? BLOG_PLANTILLA1_TEXT_CLASS : DEFAULT_TEXT_CLASS;

  return <div className={className} dangerouslySetInnerHTML={{ __html: contenido }} />;
}
