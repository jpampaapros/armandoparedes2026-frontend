import {
  BLOG_PLANTILLA1_CTA_TEXT_CLASS,
  BLOG_PLANTILLA1_DIVIDER_CLASS,
  BLOG_PLANTILLA1_PREGUNTA_CLASS,
  BLOG_PLANTILLA1_TEXT_CLASS,
} from "./blog-plantilla-styles";
import { acfImageUrl, BlogPlantilla1Image } from "./BlogPlantilla1Image";
import type { BlogPostAcf } from "@/lib/types";
import { toArray } from "@/lib/utils";

function hasHtml(value?: string): boolean {
  if (!value?.trim()) return false;
  return value.replace(/<[^>]+>/g, "").trim().length > 0;
}

function SectionDivider() {
  return <hr className={`${BLOG_PLANTILLA1_DIVIDER_CLASS} my-40 md:my-48`} />;
}

type BlogPlantilla1BodyProps = {
  acf: BlogPostAcf;
};

export function BlogPlantilla1Body({ acf }: BlogPlantilla1BodyProps) {
  const frentes = toArray(acf.frentes_s4);

  const hasS1 =
    hasHtml(acf.texto_s1) ||
    Boolean(acfImageUrl(acf.imagen_principal_s1)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s1));
  const hasS2 =
    hasHtml(acf.texto_s2) ||
    hasHtml(acf.texto_derecha_s2) ||
    Boolean(acfImageUrl(acf.imagen_principal_s2));
  const hasS3 =
    hasHtml(acf.texto_s3) ||
    Boolean(acfImageUrl(acf.imagen_principal_s3)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s3));
  const hasS4 =
    hasHtml(acf.texto_s4) ||
    Boolean(acfImageUrl(acf.imagen_principal_s4)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s4)) ||
    Boolean(acf.pregunta_s5?.trim());
  const hasS5 =
    hasHtml(acf.texto_s5) ||
    Boolean(acfImageUrl(acf.imagen_principal_s5)) ||
    frentes.length > 0;

  if (!hasS1 && !hasS2 && !hasS3 && !hasS4 && !hasS5) {
    return null;
  }

  return (
    <div className="mx-auto w-full max-w-1440 px-16 py-40 md:px-72 md:py-72">
      <div className="mx-auto flex w-full max-w-[1296px] flex-col">
        {hasS1 ? (
          <section
            data-section="blog_plantilla_s1"
            className="grid grid-cols-1 gap-24 md:grid-cols-12 md:gap-11 md:gap-y-40"
          >
            <div className="flex flex-col gap-24 md:col-span-5 md:gap-40 justify-between">
              {hasHtml(acf.texto_s1) ? (
                <div
                  className={BLOG_PLANTILLA1_TEXT_CLASS}
                  dangerouslySetInnerHTML={{ __html: acf.texto_s1 ?? "" }}
                />
              ) : null}
              <BlogPlantilla1Image
                image={acf.imagen_secundaria_s1}
                className="aspect-[188/282] max-w-[188px] md:aspect-[188/282]"
                sizes="188px"
              />
            </div>
            <BlogPlantilla1Image
              image={acf.imagen_principal_s1}
              className="aspect-[636/680] md:col-span-7 md:col-start-6 md:aspect-[636/680]"
              sizes="(max-width: 768px) 100vw, 636px"
            />
          </section>
        ) : null}

        {hasS1 && hasS2 ? <SectionDivider /> : null}

        {hasS2 ? (
          <section data-section="blog_plantilla_s2" className="flex gap-24">
            <BlogPlantilla1Image
                image={acf.imagen_principal_s2}
                className="w-full md:w-856 h-535"
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            {hasHtml(acf.texto_s2) ? (
              <div
                className={BLOG_PLANTILLA1_TEXT_CLASS}
                dangerouslySetInnerHTML={{ __html: acf.texto_s2 ?? "" }}
              />
            ) : null}
            {/* <div className="grid grid-cols-1 items-start gap-24 md:grid-cols-12 md:gap-11">

              {hasHtml(acf.texto_derecha_s2) ? (
                <div
                  className={`md:col-span-5 ${BLOG_PLANTILLA1_TEXT_CLASS} md:text-15 md:leading-20`}
                  dangerouslySetInnerHTML={{ __html: acf.texto_derecha_s2 ?? "" }}
                />
              ) : null}
            </div> */}
          </section>
        ) : null}

        {hasS2 && hasS3 ? <SectionDivider /> : null}
        {!hasS2 && hasS1 && hasS3 ? <SectionDivider /> : null}

        {hasS3 ? (
          <section
            data-section="blog_plantilla_s3"
            className="flex gap-24  md:gap-11 justify-between"
          >
            {hasHtml(acf.texto_s3) ? (
              <div
                className={`md:col-span-8 md:self-center ${BLOG_PLANTILLA1_TEXT_CLASS}`}
                dangerouslySetInnerHTML={{ __html: acf.texto_s3 ?? "" }}
              />
            ) : null}
            <div className="flex gap-19 items-end">
            <BlogPlantilla1Image
              image={acf.imagen_secundaria_s3}
              className="md:w-312 md:h-515"
              sizes="33vw"
            />
                        <BlogPlantilla1Image
              image={acf.imagen_principal_s3}
              className="md:w-534 md:h-515"
              sizes="100vw"
            />
            </div>
          </section>
        ) : null}

        {(hasS3 || hasS2 || hasS1) && hasS4 ? <SectionDivider /> : null}

        {hasS4 ? (
          <section data-section="blog_plantilla_s4" className="flex flex-col gap-24">
            <div className="flex gap-24  md:gap-11 justify-between">
              <div className="flex flex-col gap-40 md:col-span-4">
                {hasHtml(acf.texto_s4) ? (
                  <div
                    className={`${BLOG_PLANTILLA1_TEXT_CLASS} md:text-15 md:leading-20`}
                    dangerouslySetInnerHTML={{ __html: acf.texto_s4 ?? "" }}
                  />
                ) : null}
                {acf.pregunta_s5?.trim() ? (
                  <p className={BLOG_PLANTILLA1_PREGUNTA_CLASS}>
                    {acf.pregunta_s5.trim()}
                  </p>
                ) : null}
              </div>
              <div className="flex gap-12 items-end">
              <BlogPlantilla1Image
                image={acf.imagen_secundaria_s4}
                className="md:w-205 md:h-308"
                sizes="312px"
              />
              <BlogPlantilla1Image
                image={acf.imagen_principal_s4}
                className="md:w-416 md:h-471"
                sizes="534px"
              />
              </div>
            </div>
          </section>
        ) : null}

        {hasS4 && hasS5 ? <SectionDivider /> : null}
        {!hasS4 && (hasS3 || hasS2 || hasS1) && hasS5 ? <SectionDivider /> : null}

        {hasS5 ? (
          <section data-section="blog_plantilla_s5" className="flex flex-col gap-24">
            <div className="grid grid-cols-1 items-end gap-24 md:grid-cols-12 md:gap-11">
              <div className="flex flex-col gap-24 md:col-span-5 md:max-w-[416px]">
                {hasHtml(acf.texto_s5) ? (
                  <div
                    className={`${BLOG_PLANTILLA1_TEXT_CLASS} ${BLOG_PLANTILLA1_CTA_TEXT_CLASS}`}
                    dangerouslySetInnerHTML={{ __html: acf.texto_s5 ?? "" }}
                  />
                ) : null}
              </div>
              <div className="flex flex-col gap-11 md:col-span-7 md:col-start-6 md:flex-row md:items-end md:justify-end">
                {frentes[0] ? (
                  <BlogPlantilla1Image
                    image={frentes[0].imagen}
                    className="aspect-[205/308] w-full max-w-[205px] shrink-0"
                    sizes="205px"
                  />
                ) : null}
                <BlogPlantilla1Image
                  image={acf.imagen_principal_s5}
                  className="aspect-[416/471] w-full max-w-[416px]"
                  sizes="416px"
                />
              </div>
            </div>
            {frentes.length > 1 ? (
              <div className="flex flex-wrap justify-end gap-11">
                {frentes.slice(1).map((frente, index) => {
                  const img = acfImageUrl(frente.imagen);
                  return (
                  <BlogPlantilla1Image
                    key={img?.id ?? img?.ID ?? index}
                    image={frente.imagen}
                    className="aspect-[416/471] w-full max-w-[416px]"
                    sizes="416px"
                  />
                  );
                })}
              </div>
            ) : null}
          </section>
        ) : null}
      </div>
    </div>
  );
}