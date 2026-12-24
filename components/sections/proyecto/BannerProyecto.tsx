"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import type { EmblaCarouselType } from "embla-carousel";
import { EmblaSlider } from "@/components/EmblaSlider";
import type { ACFImage } from "@/lib/types";
import { cn } from "@/lib/utils";

type BannerSlide = {
  imagen?: ACFImage;
  imagen_mobile?: ACFImage | false;
};

type BannerProyectoProps = {
  logo?: string;
  badge?: string;
  badge_color?: string;
  distrito?: string;
  slides?: BannerSlide[];
  ocultar_en_movil?: boolean;
};

function slideHasImage(slide: BannerSlide) {
  return Boolean(
    slide?.imagen?.url ||
      (slide?.imagen_mobile && typeof slide.imagen_mobile === "object" && slide.imagen_mobile.url),
  );
}

/** Imagen desktop + imagen_mobile con corte md (767px), como el banner del home. */
function BannerSlideImage({
  image,
  imageMobile,
  priority,
}: {
  image?: ACFImage;
  imageMobile?: ACFImage | false;
  priority?: boolean;
}) {
  const mobile = imageMobile && typeof imageMobile === "object" ? imageMobile : undefined;
  const desktopUrl = image?.url || mobile?.url;
  const mobileUrl = mobile?.url || image?.url;
  if (!desktopUrl && !mobileUrl) return null;

  const alt = image?.alt || mobile?.alt || "";
  if (desktopUrl === mobileUrl && desktopUrl) {
    return (
      <Image
        src={desktopUrl}
        alt={alt}
        fill
        sizes="100vw"
        className="object-cover"
        priority={priority}
      />
    );
  }

  return (
    <>
      {mobileUrl && (
        <Image
          src={mobileUrl}
          alt={alt}
          fill
          sizes="100vw"
          className="object-cover md:hidden"
          priority={priority}
        />
      )}
      {desktopUrl && (
        <Image
          src={desktopUrl}
          alt={alt}
          fill
          sizes="100vw"
          className="hidden object-cover md:block"
          priority={priority}
        />
      )}
    </>
  );
}

/** Ritmo del hero en Figma: ~3s por slide con fundido. */
const SLIDE_DELAY_MS = 3000;
const FADE_DURATION = 25;

export function BannerProyecto({
  logo,
  badge,
  badge_color,
  distrito,
  slides = [],
  ocultar_en_movil = false,
}: BannerProyectoProps) {
  const items = useMemo(() => slides.filter(slideHasImage), [slides]);
  const hasMultiple = items.length > 1;

  const plugins = useMemo(
    () =>
      hasMultiple
        ? [
            Fade(),
            Autoplay({
              delay: SLIDE_DELAY_MS,
              stopOnInteraction: false,
              breakpoints: {
                "(prefers-reduced-motion: reduce)": { active: false },
              },
            }),
          ]
        : [],
    [hasMultiple],
  );

  const [api, setApi] = useState<EmblaCarouselType>();
  const [selected, setSelected] = useState(0);

  const badgeBg = badge_color?.trim() || "#707070";
  const distritoLabel = distrito?.trim() || undefined;
  const badgeLabel = badge?.trim() || undefined;

  return (
    <section
      data-layout="banner_proyecto"
      className={`w-full ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <div className="relative isolate flex h-672 w-full flex-col items-center justify-center overflow-hidden pt-60 md:h-800">
        {items.length > 0 ? (
          <EmblaSlider
            slides={items}
            className="absolute inset-0 z-[1] h-full"
            viewportClassName="h-full"
            effect="fade"
            duration={FADE_DURATION}
            loop={hasMultiple}
            draggable={hasMultiple}
            plugins={plugins}
            onApiReady={setApi}
            onSelectChange={setSelected}
            showArrows={false}
            showBullets={false}
            renderSlide={(slide, index) => (
              <div className="relative h-full min-h-full w-full">
                <BannerSlideImage
                  image={slide.imagen}
                  imageMobile={slide.imagen_mobile}
                  priority={index === 0}
                />
              </div>
            )}
          />
        ) : (
          <div className="absolute inset-0 z-[1] bg-neutral-800" aria-hidden />
        )}

        <div className="pointer-events-none absolute inset-0 z-[2] bg-[#00000040]" aria-hidden />

        <div className="relative z-[4] flex w-full max-w-[90%] flex-col items-center justify-center px-16 text-center">
          {logo ? (
            <header className="relative h-130 w-214 shrink-0 md:h-183 md:w-301">
              <Image
                src={logo}
                alt=""
                fill
                sizes="(max-width: 768px) 214px, 301px"
                className="object-contain"
                priority
              />
            </header>
          ) : null}

          {(distritoLabel || badgeLabel) && (
            <div className={cn("flex flex-col items-center gap-8", logo && "mt-20 md:mt-24")}>
              {distritoLabel ? (
                <p className="m-0 font-poppins text-24 font-bold leading-29 text-white">{distritoLabel}</p>
              ) : null}
              {badgeLabel ? (
                <p
                  className="m-0 rounded-4 border border-solid border-[#ffffff42] px-12 py-4 font-poppins text-15 font-light leading-20 text-white backdrop-blur-[7.3px]"
                  style={{ backgroundColor: `${badgeBg}61` }}
                >
                  {badgeLabel}
                </p>
              ) : null}
            </div>
          )}
        </div>

        {hasMultiple && (
          <div className="absolute bottom-20 left-1/2 z-[4] flex -translate-x-1/2 gap-12">
            {items.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Ir al slide ${index + 1}`}
                aria-current={selected === index ? "true" : undefined}
                onClick={() => {
                  api?.scrollTo(index);
                  api?.plugins().autoplay?.reset();
                }}
                className={cn(
                  "h-[4px] w-56 shrink-0 cursor-pointer rounded-[2px] border-0 bg-white p-0 transition-opacity",
                  selected === index ? "opacity-100" : "opacity-50",
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}