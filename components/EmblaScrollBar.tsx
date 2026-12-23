"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import type { EmblaCarouselType } from "embla-carousel";
import { cn } from "@/lib/utils";

type EmblaScrollBarProps = {
  api: EmblaCarouselType | null;
  className?: string;
  thumbClassName?: string;
};

/**
 * Barra de desplazamiento de un carrusel Embla sin loop: el tirador mide la porción visible y
 * sigue el scroll. Se puede hacer clic o arrastrar para ir al slide más cercano. Se oculta si
 * todos los slides entran en pantalla.
 */
export function EmblaScrollBar({ api, className, thumbClassName }: EmblaScrollBarProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      const track = trackRef.current;
      const thumb = thumbRef.current;
      if (!track || !thumb) return;
      const contentWidth = api.containerNode().scrollWidth;
      const ratio = contentWidth > 0 ? Math.min(1, api.rootNode().clientWidth / contentWidth) : 1;
      const progress = Math.max(0, Math.min(1, api.scrollProgress()));
      track.hidden = !api.canScrollPrev() && !api.canScrollNext();
      thumb.style.width = `${ratio * 100}%`;
      thumb.style.left = `${progress * (1 - ratio) * 100}%`;
    };
    update();
    api.on("scroll", update).on("select", update).on("reInit", update);
    return () => {
      api.off("scroll", update).off("select", update).off("reInit", update);
    };
  }, [api]);

  const scrollToPointer = (event: PointerEvent<HTMLDivElement>) => {
    const thumb = thumbRef.current;
    if (!api || !thumb) return;
    const track = event.currentTarget.getBoundingClientRect();
    const thumbWidth = thumb.offsetWidth;
    const target = (event.clientX - track.left - thumbWidth / 2) / (track.width - thumbWidth);
    const snaps = api.scrollSnapList();
    const nearest = snaps.reduce(
      (best, snap, index) => (Math.abs(snap - target) < Math.abs(snaps[best] - target) ? index : best),
      0,
    );
    api.scrollTo(nearest);
  };

  return (
    // Solo es un atajo para el puntero: con teclado, el foco en las tarjetas ya mueve el carrusel.
    <div
      ref={trackRef}
      aria-hidden="true"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        scrollToPointer(event);
      }}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) scrollToPointer(event);
      }}
      // El ::before amplía la zona de clic sin engrosar la barra.
      className={cn(
        "relative cursor-pointer touch-none select-none before:absolute before:inset-x-0 before:-inset-y-10 before:content-['']",
        className,
      )}
    >
      <div ref={thumbRef} className={cn("absolute left-0 top-0 h-full", thumbClassName)} />
    </div>
  );
}
