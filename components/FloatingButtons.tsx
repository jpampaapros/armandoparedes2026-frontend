"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type FloatingButtonsProps = {
  whatsapp?: string;
  showAfterScroll?: boolean;
  /** Botón de 51px sin cierre del rediseño (Figma: Button_Icon_Flying). */
  compact?: boolean;
};

function buildWhatsAppUrl(value: string): string {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  const digits = trimmed.replace(/\D/g, "");
  return `https://wa.me/${digits}`;
}

export function FloatingButtons({ whatsapp, showAfterScroll = false, compact = false }: FloatingButtonsProps) {
  const [dismissed, setDismissed] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    if (!showAfterScroll) return;
    const revealOnScroll = () => {
      if (window.scrollY < 80) return;
      setHasScrolled(true);
      window.removeEventListener("scroll", revealOnScroll);
    };
    window.addEventListener("scroll", revealOnScroll, { passive: true });
    revealOnScroll();
    return () => window.removeEventListener("scroll", revealOnScroll);
  }, [showAfterScroll]);

  if (!whatsapp?.trim() || dismissed || (showAfterScroll && !hasScrolled)) return null;

  if (compact) {
    return (
      <a
        href={buildWhatsAppUrl(whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="floating-whatsapp fixed bottom-24 right-24 z-40 flex h-51 w-51 items-center justify-center rounded-10 bg-gradient-to-b from-[#3fed60] to-[#1acd3d] shadow-[0_calc(4*var(--fx))_calc(8*var(--fx))_calc(3*var(--fx))_#00000026] transition-opacity hover:opacity-90 md:right-50"
      >
        <Image
          unoptimized
          src="/images/floating-buttons/whatsapp-outline.svg"
          alt=""
          width={24}
          height={24}
          className="h-24 w-24"
        />
      </a>
    );
  }

  return (
    <div
      className="floating-whatsapp fixed bottom-10 right-10 z-40 flex flex-col"
      aria-label="Acciones rápidas"
    >
      <div className="relative">
        <a
          href={buildWhatsAppUrl(whatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-70 w-70 items-center justify-center rounded-20 bg-whatsapp transition-opacity hover:opacity-90"
          aria-label="Contactar por WhatsApp"
        >
          <Image
            unoptimized
            src="/images/floating-buttons/whatsapp-icon.svg"
            alt="WhatsApp"
            width={50}
            height={50}
            className="h-50 w-50"
          />
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="absolute right-4 top-4 flex h-18 w-18 cursor-pointer appearance-none items-center justify-center border-0 bg-transparent p-0 text-white transition-opacity hover:opacity-70"
          aria-label="Cerrar botón de WhatsApp"
        >
          <svg
            viewBox="0 0 10 10"
            fill="none"
            className="h-10 w-10 shrink-0"
            aria-hidden="true"
          >
            <path
              d="M1 1l8 8M9 1l-8 8"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
