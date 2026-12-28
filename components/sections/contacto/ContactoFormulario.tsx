"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ContactoForm } from "@/components/forms/ContactoForm";
import { BotonOpcion } from "@/components/sections/contacto/BotonOpcion";
import { Postventa } from "@/components/sections/contacto/Postventa";
import { SalasDeVentas } from "@/components/sections/contacto/SalasDeVentas";
import type { ContactoFormularioSection, ContactoPageFields, Delivered, Project } from "@/lib/types";
import { toArray } from "@/lib/utils";

const TABS = [
  { id: "solicitar-informacion", label: "Solicitar información", color: "#eb75af" },
  { id: "salas-de-ventas", label: "Salas de ventas", color: "#e5d357" },
  { id: "postventa", label: "Postventa", color: "#90c7da" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/** Valida el query `?tab=` contra los ids conocidos del tablist. */
function isTabId(value: string | null): value is TabId {
  return TABS.some((tab) => tab.id === value);
}

type ContactoFormularioProps = Omit<ContactoFormularioSection, "acf_fc_layout" | "banner"> & {
  /** Campos del formulario de leads (ids de CF7, opciones de los selects) que no viven en el layout. */
  formulario: Omit<ContactoPageFields, "secciones">;
  proyectos: Project[];
  entregados: Delivered[];
};

export function ContactoFormulario({
  pregunta,
  solicitar_informacion,
  salas_de_ventas,
  postventa,
  preguntas_frecuentes,
  formulario,
  proyectos,
  entregados,
}: ContactoFormularioProps) {
  // Deep-link desde gracias-postventa: `/contacto?tab=postventa#postventa-faq`.
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const [activo, setActivo] = useState<TabId>(() => (isTabId(tabParam) ? tabParam : "solicitar-informacion"));
  const nombres: Record<TabId, string | undefined> = {
    "solicitar-informacion": solicitar_informacion?.nombre_pestana,
    "salas-de-ventas": salas_de_ventas?.nombre_pestana,
    postventa: postventa?.nombre_pestana,
  };
  // Postventa atiende a propietarios: también de edificios ya entregados.
  const proyectosPostventa = [...new Set([...proyectos, ...entregados].map((p) => p.title.rendered))];

  // Si cambia `?tab=` (navegación client-side), sincroniza la pestaña activa durante el render.
  const [tabParamPrevio, setTabParamPrevio] = useState(tabParam);
  if (tabParam !== tabParamPrevio) {
    setTabParamPrevio(tabParam);
    if (isTabId(tabParam)) setActivo(tabParam);
  }

  // Con `#postventa-faq`, espera a que el panel Postventa esté visible y hace scroll a las FAQ.
  useEffect(() => {
    if (activo !== "postventa" || typeof window === "undefined") return;
    if (window.location.hash !== "#postventa-faq") return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("postventa-faq")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [activo]);

  return (
    <section data-layout="formulario" className="contacto-escala w-full bg-[#f9f9f9] px-16 pb-80 pt-40 md:px-72 md:pb-120 md:pt-0">
      <div className="mx-auto w-full max-w-1296">
        {/* En desktop la cabecera queda fija al hacer scroll; el espacio superior deja lugar al header del sitio. */}
        <div className="flex flex-col items-center gap-16 border-0 border-b border-solid border-[#aeaeae] bg-[#f9f9f9] py-16 md:sticky md:top-0 md:z-10 md:items-start md:pt-74">
          <p className="m-0 font-poppins text-17 font-light leading-22 text-[#0b0b0b]">{pregunta?.trim() || "¿Qué necesitas hoy?"}</p>
          <div role="tablist" aria-label="Opciones de contacto" className="flex w-full flex-col gap-6 md:flex-row">
            {TABS.map((tab) => (
              <BotonOpcion
                key={tab.id}
                id={`tab-${tab.id}`}
                role="tab"
                aria-selected={activo === tab.id}
                aria-controls={`panel-${tab.id}`}
                activo={activo === tab.id}
                color={tab.color}
                onClick={() => setActivo(tab.id)}
              >
                {nombres[tab.id]?.trim() || tab.label}
              </BotonOpcion>
            ))}
          </div>
        </div>

        {/* Los paneles quedan montados para no perder lo escrito en el formulario al cambiar de pestaña. */}
        <div id="panel-solicitar-informacion" className="md:mt-36" role="tabpanel" aria-labelledby="tab-solicitar-informacion" hidden={activo !== "solicitar-informacion"}>
          <ContactoForm {...formulario} titulo={solicitar_informacion?.titulo || formulario.titulo} formulario_id={solicitar_informacion?.formulario_id || formulario.formulario_id || undefined} etiqueta={solicitar_informacion?.etiqueta} texto={solicitar_informacion?.texto} adorno={solicitar_informacion?.imagen || "/images/contacto/buzon.webp"} proyectos={proyectos} />
        </div>
        <div id="panel-salas-de-ventas" className="mt-40" role="tabpanel" aria-labelledby="tab-salas-de-ventas" hidden={activo !== "salas-de-ventas"}>
          <SalasDeVentas titulo={salas_de_ventas?.titulo || undefined} cards={toArray(salas_de_ventas?.cards)} />
        </div>
        <div id="panel-postventa" className="mt-40" role="tabpanel" aria-labelledby="tab-postventa" hidden={activo !== "postventa"}>
          <Postventa
            titulo_secundario={postventa?.titulo_secundario}
            subtitulo_secundario={postventa?.subtitulo_secundario}
            imagen={postventa?.imagen}
            formulario_id={postventa?.formulario_id || undefined}
            preguntas={{ etiqueta: preguntas_frecuentes?.etiqueta, titulo: preguntas_frecuentes?.titulo || undefined, grupos: toArray(preguntas_frecuentes?.grupos) }}
            proyectos={proyectosPostventa}
          />
        </div>
      </div>
    </section>
  );
}
