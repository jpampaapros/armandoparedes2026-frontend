import type { ReactNode } from "react";
import {
  BLOG_PLANTILLA1_DIVIDER_CLASS,
  BLOG_PLANTILLA1_PREGUNTA_CLASS,
  BLOG_PLANTILLA1_TEXT_CLASS,
} from "./blog-plantilla-styles";
import { acfImageUrl, BlogPlantilla1Image } from "./BlogPlantilla1Image";
import type { BlogPostAcf } from "@/lib/types";

/** Intro S1 — mobile 17/22 (Figma 20147:23017), desktop 17/22 en columna 416px. */
const TEXT_S1_CLASS = `${BLOG_PLANTILLA1_TEXT_CLASS} text-17 leading-22 md:max-w-[416px]`;
/** Cuerpo 15/20 en S2–S4 (mobile y desktop en P1). */
const TEXT_S15_CLASS =
  "min-w-0 max-w-full font-poppins text-15 font-light leading-20 text-[#868686] [&_p]:m-0 [&_p+p]:mt-16 [&_strong]:font-bold [&_em]:italic [&_a]:font-light [&_a]:text-[#868686] [&_a]:underline [&_h2]:font-libre-bodoni [&_h2]:text-36 [&_h2]:text-[#383838] [&_h2]:leading-40";
const TEXT_S2_COLUMN_CLASS = `${TEXT_S15_CLASS} md:max-w-[409px]`;
const TEXT_S4_CLASS = `${TEXT_S15_CLASS} md:max-w-[416px] [&_p]:text-[#868686] [&_p:last-child]:font-medium [&_p:last-child]:text-24 [&_p:last-child]:leading-29 [&_p:last-child]:text-[#383838] [&_p:last-child_a]:font-medium [&_p:last-child_a]:text-[#383838] [&_p:last-child_a]:underline`;

function hasHtml(value?: string): boolean {
  if (!value?.trim()) return false;
  return value.replace(/<[^>]+>/g, "").trim().length > 0;
}

function SectionDivider() {
  return <hr className={`${BLOG_PLANTILLA1_DIVIDER_CLASS} my-40 md:my-48`} />;
}

function PlantillaHtml({
  html,
  className,
}: {
  html?: string;
  className: string;
}) {
  if (!hasHtml(html)) return null;
  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: html ?? "" }}
    />
  );
}

type BlogPlantilla1BodyProps = {
  acf: BlogPostAcf;
};

export function BlogPlantilla1Body({ acf }: BlogPlantilla1BodyProps) {
  const citaS3 = acf.pregunta_s5?.trim();

  const hasS1 =
    hasHtml(acf.texto_s1) ||
    Boolean(acfImageUrl(acf.imagen_principal_s1)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s1));
  const hasS2 =
    Boolean(acfImageUrl(acf.imagen_principal_s2)) ||
    hasHtml(acf.texto_s2) ||
    hasHtml(acf.texto_derecha_s2);
  const hasS3 =
    hasHtml(acf.texto_s3) ||
    Boolean(citaS3) ||
    Boolean(acfImageUrl(acf.imagen_principal_s3)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s3));
  const hasS4 =
    hasHtml(acf.texto_s4) ||
    Boolean(acfImageUrl(acf.imagen_principal_s4)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s4));

  if (!hasS1 && !hasS2 && !hasS3 && !hasS4) {
    return null;
  }

  const blocks: { key: string; node: ReactNode }[] = [];
  const push = (key: string, node: ReactNode) => blocks.push({ key, node });

  if (hasS1) {
    push(
      "s1",
      <section
        data-section="blog_plantilla_s1"
        className="flex flex-col gap-24 md:grid md:grid-cols-12 md:gap-11 md:gap-y-40"
      >
        <div className="flex flex-col gap-24 md:col-span-5 md:justify-between md:gap-40">
          <PlantillaHtml html={acf.texto_s1} className={TEXT_S1_CLASS} />
          <BlogPlantilla1Image
            image={acf.imagen_secundaria_s1}
            className="aspect-[153/229] w-[153px] md:aspect-[188/282] md:w-full md:max-w-[188px]"
            sizes="(max-width: 767px) 153px, 188px"
          />
        </div>
        <BlogPlantilla1Image
          image={acf.imagen_principal_s1}
          className="aspect-[408/450] w-full md:col-span-7 md:col-start-6 md:aspect-[636/680]"
          sizes="(max-width: 767px) 100vw, 636px"
        />
      </section>,
    );
  }

  if (hasS2) {
    push(
      "s2",
      <section
        data-section="blog_plantilla_s2"
        className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-11"
      >
        <BlogPlantilla1Image
          image={acf.imagen_principal_s2}
          className="aspect-[408/300] w-full shrink-0 md:aspect-[856/535] md:w-856 md:h-535 md:max-w-none"
          sizes="(max-width: 767px) 100vw, 856px"
        />
        <div className="flex min-w-0 flex-col gap-16 md:max-w-[409px]">
          <PlantillaHtml html={acf.texto_s2} className={TEXT_S2_COLUMN_CLASS} />
          <PlantillaHtml
            html={acf.texto_derecha_s2}
            className={TEXT_S2_COLUMN_CLASS}
          />
        </div>
      </section>,
    );
  }

  if (hasS3) {
    push(
      "s3",
      <section
        data-section="blog_plantilla_s3"
        className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-11"
      >
        <div className="flex w-full flex-col gap-40 md:max-w-[412px] md:shrink-0">
          <PlantillaHtml html={acf.texto_s3} className={TEXT_S15_CLASS} />
          {citaS3 ? (
            <p className={BLOG_PLANTILLA1_PREGUNTA_CLASS}>{citaS3}</p>
          ) : null}
        </div>
        <div className="-mx-16 flex gap-12 overflow-x-auto px-16 pb-4 [scrollbar-width:none] md:mx-0 md:shrink-0 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden md:flex md:items-end md:gap-19">
          <BlogPlantilla1Image
            image={acf.imagen_secundaria_s3}
            className="aspect-[231/420] h-[420px] w-[231px] max-w-none shrink-0 md:aspect-[312/515] md:h-515 md:w-312"
            sizes="(max-width: 767px) 231px, 312px"
          />
          <BlogPlantilla1Image
            image={acf.imagen_principal_s3}
            className="aspect-[396/420] h-[420px] w-[396px] max-w-none shrink-0 md:aspect-[534/515] md:h-515 md:w-534"
            sizes="(max-width: 767px) 396px, 534px"
          />
        </div>
      </section>,
    );
  }

  if (hasS4) {
    push(
      "s4",
      <section
        data-section="blog_plantilla_s4"
        className="flex flex-col gap-24 md:flex-row md:items-end md:justify-between md:gap-11"
      >
        <div className="w-full md:max-w-[416px] md:shrink-0">
          <PlantillaHtml html={acf.texto_s4} className={TEXT_S4_CLASS} />
        </div>
        <div className="-mx-16 flex gap-12 overflow-x-auto px-16 pb-4 [scrollbar-width:none] md:mx-0 md:shrink-0 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden md:flex md:items-end">
          <BlogPlantilla1Image
            image={acf.imagen_secundaria_s4}
            className="aspect-[183/275] h-[275px] w-[183px] max-w-none shrink-0 md:aspect-[205/308] md:h-308 md:w-205"
            sizes="(max-width: 767px) 183px, 205px"
          />
          <BlogPlantilla1Image
            image={acf.imagen_principal_s4}
            className="aspect-[370/420] h-[420px] w-[370px] max-w-none shrink-0 md:aspect-[416/471] md:h-471 md:w-416"
            sizes="(max-width: 767px) 370px, 416px"
          />
        </div>
      </section>,
    );
  }

  return (
    <div className="mx-auto w-full max-w-1440 px-16 py-40 md:px-72 md:py-72">
      <div className="mx-auto flex w-full max-w-[1296px] flex-col">
        {blocks.map(({ key, node }, index) => (
          <div key={key}>
            {index > 0 ? <SectionDivider /> : null}
            {node}
          </div>
        ))}
      </div>
    </div>
  );
}