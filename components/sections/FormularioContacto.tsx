"use client";

import { ContactoForm } from "@/components/forms/ContactoForm";
import type { LeadContext } from "@/lib/lead";
import type { ACFImage } from "@/lib/types";

const DISTRITOS = [
  "Lima",
  "Miraflores",
  "San Isidro",
  "Surco",
  "La Molina",
  "San Borja",
  "Ate",
  "Comas",
  "Independencia",
  "Los Olivos",
];

type FormularioContactoProps = {
  titulo?: string;
  texto?: string;
  adorno?: string | ACFImage | false | null;
  formulario_id?: string | number;
  color_titulo?: string;
  color_boton?: string;
  lead?: LeadContext;
  presupuestos?: string[];
  ocultar_en_movil?: boolean;
};

export function FormularioContacto({
  titulo,
  texto,
  adorno,
  formulario_id,
  color_boton,
  lead,
  presupuestos,
  ocultar_en_movil = false,
}: FormularioContactoProps) {
  return (
    <section
      data-layout="formulario_contacto"
      className={`w-full bg-[#eee] px-16 py-80 lg:px-72 lg:py-100 ${ocultar_en_movil ? "hidden md:block" : ""}`}
    >
      <ContactoForm
        variant="project"
        titulo={titulo}
        texto={texto}
        adorno={adorno}
        formulario_id={formulario_id || "4"}
        distritos={DISTRITOS}
        presupuestos={presupuestos}
        color_boton={color_boton}
        lead={lead}
      />
    </section>
  );
}