import type { ReactNode } from "react";
import {
  BLOG_PLANTILLA1_CTA_TEXT_CLASS,
  BLOG_PLANTILLA1_DIVIDER_CLASS,
  BLOG_PLANTILLA1_PREGUNTA_CLASS,
  BLOG_PLANTILLA1_TEXT_CLASS,
  BLOG_PLANTILLA2_BODY_17_CLASS,
  BLOG_PLANTILLA2_FRENTES_NUM_CLASS,
} from "./blog-plantilla-styles";
import { acfImageUrl, BlogPlantilla1Image } from "./BlogPlantilla1Image";
import type { BlogPostAcf, BlogPostFrenteS4 } from "@/lib/types";
import { toArray } from "@/lib/utils";

const TEXT_S1_CLASS = `${BLOG_PLANTILLA1_TEXT_CLASS} text-17 leading-22 md:max-w-[416px]`;
const TEXT_S15_CLASS =
  "min-w-0 max-w-full font-poppins text-15 font-light leading-20 text-[#868686] [&_p]:m-0 [&_p+p]:mt-16 [&_strong]:font-bold [&_em]:italic [&_a]:font-light [&_a]:text-[#868686] [&_a]:underline";
const TEXT_S2_COL_CLASS = `${TEXT_S15_CLASS} md:max-w-[409px]`;

function hasHtml(value?: string): boolean {
  if (!value?.trim()) return false;
  return value.replace(/<[^>]+>/g, "").trim().length > 0;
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

function SectionDivider() {
  return <hr className={`${BLOG_PLANTILLA1_DIVIDER_CLASS} my-40 md:my-48`} />;
}

function frenteHtml(frente: BlogPostFrenteS4): string | undefined {
  return frente.texto ?? frente.contenido;
}

function FrenteNumero(index: number, frente: BlogPostFrenteS4): string {
  const raw = frente.numero?.trim();
  if (raw) return raw.padStart(2, "0");
  return String(index + 1).padStart(2, "0");
}

/** Desktop: columnas 01/03/05 — mobile usa orden natural en grid de 2. */
function frentesColumnMajorOrder(count: number, cols = 3): number[] {
  if (count === 0) return [];
  const rows = Math.ceil(count / cols);
  const order: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = c * rows + r;
      if (idx < count) order.push(idx);
    }
  }
  return order;
}

function FrenteCard({
  frente,
  index,
}: {
  frente: BlogPostFrenteS4;
  index: number;
}) {
  return (
    <div className="flex max-w-[196px] flex-col gap-16 md:max-w-[416px]">
      <span className={BLOG_PLANTILLA2_FRENTES_NUM_CLASS}>
        {FrenteNumero(index, frente)}
      </span>
      <PlantillaHtml
        html={frenteHtml(frente)}
        className={BLOG_PLANTILLA2_BODY_17_CLASS}
      />
    </div>
  );
}

function FrentesPlantilla2({ frentes }: { frentes: BlogPostFrenteS4[] }) {
  const withText = frentes
    .map((frente, index) => ({ frente, index }))
    .filter(({ frente }) => hasHtml(frenteHtml(frente)));
  if (withText.length === 0) return null;

  const desktopOrder = frentesColumnMajorOrder(withText.length).map(
    (i) => withText[i],
  );

  return (
    <>
      <div className="grid grid-cols-2 gap-x-16 gap-y-40 md:hidden">
        {withText.map(({ frente, index }) => (
          <FrenteCard key={`frente-m-${index}`} frente={frente} index={index} />
        ))}
      </div>
      <div className="hidden gap-x-24 gap-y-48 md:grid md:grid-cols-3">
        {desktopOrder.map(({ frente, index }) => (
          <FrenteCard key={`frente-d-${index}`} frente={frente} index={index} />
        ))}
      </div>
    </>
  );
}

type BlogPlantilla2BodyProps = {
  acf: BlogPostAcf;
};

export function BlogPlantilla2Body({ acf }: BlogPlantilla2BodyProps) {
  const frentes = toArray(acf.frentes_s4);
  const frentesConTexto = frentes.some((f) => hasHtml(frenteHtml(f)));

  const hasS1 =
    hasHtml(acf.texto_s1) || Boolean(acfImageUrl(acf.imagen_principal_s1));
  const hasS2 =
    Boolean(acfImageUrl(acf.imagen_principal_s2)) ||
    hasHtml(acf.texto_s2) ||
    hasHtml(acf.texto_derecha_s2);
  const hasS3 =
    hasHtml(acf.texto_s3) ||
    Boolean(acfImageUrl(acf.imagen_principal_s3)) ||
    Boolean(acfImageUrl(acf.imagen_secundaria_s3));
  const hasS4 =
    hasHtml(acf.texto_s4) ||
    Boolean(acfImageUrl(acf.imagen_principal_s4)) ||
    frentesConTexto;
  const hasS5 =
    hasHtml(acf.texto_s5) ||
    Boolean(acf.pregunta_s5?.trim()) ||
    Boolean(acfImageUrl(acf.imagen_principal_s5));

  if (!hasS1 && !hasS2 && !hasS3 && !hasS4 && !hasS5) {
    return null;
  }

  const blocks: { key: string; node: ReactNode }[] = [];
  const push = (key: string, node: ReactNode) => blocks.push({ key, node });

  if (hasS1) {
    push(
      "s1",
      <section
        data-section="blog_plantilla_2_s1"
        className="flex flex-col gap-24 md:gap-40"
      >
        <PlantillaHtml html={acf.texto_s1} className={TEXT_S1_CLASS} />
        <BlogPlantilla1Image
          image={acf.imagen_principal_s1}
          className="aspect-[408/240] w-full md:aspect-[1296/420]"
          sizes="100vw"
        />
      </section>,
    );
  }

  if (hasS2) {
    push(
      "s2",
      <section
        data-section="blog_plantilla_2_s2"
        className="flex flex-col gap-24 md:grid md:grid-cols-3 md:gap-11"
      >
        <BlogPlantilla1Image
          image={acf.imagen_principal_s2}
          className="aspect-[408/443] w-full md:aspect-[416/470] md:max-w-[416px]"
          sizes="(max-width: 767px) 100vw, 416px"
        />
        <PlantillaHtml html={acf.texto_s2} className={TEXT_S2_COL_CLASS} />
        <PlantillaHtml
          html={acf.texto_derecha_s2}
          className={TEXT_S2_COL_CLASS}
        />
      </section>,
    );
  }

  if (hasS3) {
    push(
      "s3",
      <section
        data-section="blog_plantilla_2_s3"
        className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-11"
      >
        <PlantillaHtml
          html={acf.texto_s3}
          className={`w-full md:max-w-[412px] md:shrink-0 ${TEXT_S15_CLASS}`}
        />
        <div className="-mx-16 flex gap-9 overflow-x-auto px-16 pb-4 [scrollbar-width:none] md:mx-0 md:flex md:shrink-0 md:items-end md:gap-19 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
          <BlogPlantilla1Image
            image={acf.imagen_secundaria_s3}
            className="aspect-[235/156] h-[156px] w-[235px] max-w-none shrink-0 md:aspect-[312/208] md:h-208 md:w-312"
            sizes="(max-width: 767px) 235px, 312px"
          />
          <BlogPlantilla1Image
            image={acf.imagen_principal_s3}
            className="aspect-[292/387] h-[387px] w-[292px] max-w-none shrink-0 md:aspect-[415/515] md:h-515 md:w-415"
            sizes="(max-width: 767px) 292px, 415px"
          />
        </div>
      </section>,
    );
  }

  if (hasS4) {
    push(
      "s4",
      <section
        data-section="blog_plantilla_2_s4"
        className="flex flex-col gap-24 md:gap-40"
      >
        <div className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-11">
          <PlantillaHtml
            html={acf.texto_s4}
            className={`max-w-full shrink-0 ${BLOG_PLANTILLA1_PREGUNTA_CLASS} md:max-w-[416px]`}
          />
          <BlogPlantilla1Image
            image={acf.imagen_principal_s4}
            className="aspect-[408/280] w-full md:aspect-[635/280] md:max-w-[635px] md:shrink-0"
            sizes="100vw"
          />
        </div>
        <FrentesPlantilla2 frentes={frentes} />
      </section>,
    );
  }

  if (hasS5) {
    push(
      "s5",
      <section
        data-section="blog_plantilla_2_s5"
        className="flex flex-col gap-24 md:flex-row md:items-start md:justify-between md:gap-11"
      >
        <div className="flex w-full flex-col gap-24 md:max-w-[416px] md:shrink-0 md:gap-40">
          <PlantillaHtml html={acf.texto_s5} className={TEXT_S15_CLASS} />
          {acf.pregunta_s5?.trim() ? (
            <p className={`m-0 ${BLOG_PLANTILLA1_CTA_TEXT_CLASS}`}>
              {acf.pregunta_s5.trim()}
            </p>
          ) : null}
        </div>
        <BlogPlantilla1Image
          image={acf.imagen_principal_s5}
          className="aspect-[408/500] w-full md:aspect-[416/579] md:max-w-[416px] md:shrink-0"
          sizes="(max-width: 767px) 100vw, 416px"
        />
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