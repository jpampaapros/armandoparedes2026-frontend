"use client";

import { ContactoForm } from "@/components/forms/ContactoForm";
import type { ACFImage, Project } from "@/lib/types";

type QuieroMasInformacionProps = {
  titulo?: string;
  texto?: string;
  adorno?: string | ACFImage | false | null;
  proyectos?: Project[];
  ocultar_en_movil?: boolean;
};

export function QuieroMasInformacion({
  titulo,
  texto,
  adorno,
  proyectos = [],
  ocultar_en_movil = false,
}: QuieroMasInformacionProps) {
  return (
    <section
      data-layout="quiero_mas_informacion"
      className={`w-full bg-[#eee] px-16 py-80 lg:px-72 lg:py-100 ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <ContactoForm
        variant="home"
        titulo={titulo}
        texto={texto}
        adorno={adorno}
        proyectos={proyectos}
        lead={{ formSource: "Home - Quiero más información" }}
      />
    </section>
  );
}