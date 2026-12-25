"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { EmblaScrollBar } from "@/components/EmblaScrollBar";
import { EmblaSlider } from "@/components/EmblaSlider";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilters, useProjectFilters } from "@/components/ProjectFilters";
import { getPublicCmsUrl } from "@/lib/urls";
import type { ACFImage, Project } from "@/lib/types";
import { resolveAcfMediaUrl } from "@/lib/utils";

const EYEBROW = "LO QUE ESTAMOS CONSTRUYENDO";
const GRACIAS_TEMPLATE = "page-templates/template-proyectos-interna-gracias.php";

const MAS_PROYECTOS_FILTER_STYLES = {
  sentenceCase: true,
  className: "w-full md:w-220",
  buttonClassName:
    "border-[#c1c1c1] px-10 py-4 text-15 font-light leading-20 text-[#555555]",
};

type MasProyectosProps = {
  titulo?: string;
  texto?: string;
  adorno?: string | ACFImage | false | null;
  color_titulo?: string;
  proyectos?: Project[];
  excludeProjectId?: number;
  ocultar_en_movil?: boolean;
};

export function MasProyectos({
  titulo,
  texto,
  adorno,
  color_titulo,
  proyectos: proyectosProp,
  excludeProjectId,
  ocultar_en_movil = false,
}: MasProyectosProps) {
  const [proyectosFetch, setProyectosFetch] = useState<Project[]>(proyectosProp ?? []);
  const [emblaApi, setEmblaApi] = useState<EmblaCarouselType | null>(null);
  const adornoUrl = resolveAcfMediaUrl(adorno);
  const heading = titulo?.trim() || "Otros Proyectos";
  const body = texto?.trim();

  const sourceList = proyectosProp ?? proyectosFetch;
  const proyectos = sourceList.filter(
    (p) => p.template !== GRACIAS_TEMPLATE && p.id !== excludeProjectId,
  );

  useEffect(() => {
    if (proyectosProp) return;
    let canceled = false;
    fetch(`${getPublicCmsUrl()}/wp-json/wp/v2/proyectos?per_page=100&acf_format=standard&_embed=1`)
      .then((r) => r.json())
      .then((data) => {
        if (!canceled) setProyectosFetch(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!canceled) setProyectosFetch([]);
      });
    return () => {
      canceled = true;
    };
  }, [proyectosProp]);

  const { filtered, filters } = useProjectFilters(proyectos);

  if (proyectos.length === 0) return null;

  return (
    <section
      data-layout="mas_proyectos"
      className={`w-full bg-white px-16 pb-100 pt-80 md:px-72 md:pb-100 md:pt-50 ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <div className="mx-auto flex w-full max-w-1440 flex-col gap-24">
        <div className="flex flex-col gap-20">
          <div className="flex w-full flex-col items-start gap-16 md:gap-12">
            <p className="m-0 font-poppins text-13 font-light leading-18 text-[#555555]">
              {EYEBROW}
            </p>
            <h2
              className="m-0 text-left font-libre-bodoni text-50 font-bold leading-58 text-[#0B0B0B]"
              style={color_titulo?.trim() ? { color: color_titulo.trim() } : undefined}
            >
              {heading}
            </h2>
            {body ? (
              <p className="m-0 font-poppins text-15 font-light leading-20 text-[#0B0B0B]">
                {body}
              </p>
            ) : null}
            {adornoUrl ? (
              <Image
                src={adornoUrl}
                alt=""
                width={132}
                height={132}
                className="size-132 object-contain mix-blend-multiply"
                unoptimized
              />
            ) : null}
          </div>

          <ProjectFilters
            filters={filters}
            className="grid w-full grid-cols-2 gap-12 md:flex md:flex-row md:gap-12"
            styles={{
              ...MAS_PROYECTOS_FILTER_STYLES,
              className: `${MAS_PROYECTOS_FILTER_STYLES.className} max-md:[&:nth-child(1)]:col-span-2 max-md:[&:nth-child(2)]:w-full max-md:[&:nth-child(3)]:w-full`,
            }}
          />
        </div>

        {filtered.length === 0 ? (
          <p className="m-0 font-poppins text-16 text-warm-gray">
            No hay proyectos que coincidan con los filtros.
          </p>
        ) : (
          <div className="flex flex-col gap-24">
            <CardCarousel projects={filtered} onDesktopApiReady={setEmblaApi} />
            <EmblaScrollBar
              api={emblaApi}
              className="hidden h-6 w-full overflow-hidden rounded-full bg-[#eee] md:block"
              thumbClassName="rounded-full bg-[#e0e0e0]"
            />
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCardFrame({
  variant,
  children,
}: {
  variant: "mobile" | "desktop";
  children: ReactNode;
}) {
  return (
    <div
      className={
        variant === "mobile"
          ? "h-340 w-full overflow-hidden rounded-5 [&_[data-project-card]]:h-full [&_[data-project-card]]:max-h-340"
          : "h-560 w-full overflow-hidden rounded-5 [&_[data-project-card]]:h-full [&_[data-project-card]]:w-full"
      }
    >
      {children}
    </div>
  );
}

function CardCarousel({
  projects,
  onDesktopApiReady,
}: {
  projects: Project[];
  onDesktopApiReady: (api: EmblaCarouselType) => void;
}) {
  return (
    <>
      <div className="md:hidden">
        <EmblaSlider
          slides={projects}
          slidesPerView={{ base: 1.12, md: 1 }}
          gap={16}
          loop={false}
          align="start"
          showArrows={false}
          slideClassName="shrink-0 basis-358!"
          renderSlide={(project) => (
            <ProjectCardFrame variant="mobile">
              <ProjectCard
                project={project}
                mobileDescriptionSemibold
                saleCarousel
                projectPageMobile
              />
            </ProjectCardFrame>
          )}
        />
      </div>
      <div className="relative hidden md:block md:w-[calc(50vw+50%)]">
        <EmblaSlider
          slides={projects}
          slidesPerView={1}
          gap={11}
          loop={false}
          align="start"
          showArrows={false}
          slideClassName="shrink-0 basis-560!"
          onApiReady={onDesktopApiReady}
          renderSlide={(project) => (
            <ProjectCardFrame variant="desktop">
              <ProjectCard project={project} mobileDescriptionSemibold saleCarousel />
            </ProjectCardFrame>
          )}
        />
      </div>
    </>
  );
}