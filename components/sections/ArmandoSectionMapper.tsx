import { Banner } from "@/components/sections/armando/Banner";
import { SomosUno } from "@/components/sections/armando/SomosUno";
import { Formas } from "@/components/sections/armando/Formas";
import { CadaProyecto } from "@/components/sections/armando/CadaProyecto";
import { MiVida } from "@/components/sections/armando/MiVida";
import { LineaTiempo } from "@/components/sections/armando/LineaTiempo";
import { Estilo } from "@/components/sections/armando/Estilo";
import { EncuentraTuArmando } from "@/components/sections/armando/EncuentraTuArmando";
import type { ArmandoSection } from "@/lib/types";
import { toArray } from "@/lib/utils";

type ArmandoSectionMapperProps = {
  sections: ArmandoSection[];
};

export function ArmandoSectionMapper({ sections }: ArmandoSectionMapperProps) {
  return (
    <>
      {sections.map((section, index) => {
        const key = `${section.acf_fc_layout}-${index}`;
        switch (section.acf_fc_layout) {
          case "banner":
            return <Banner key={key} titulo={section.titulo} />;
          case "somos_uno":
            return (
              <SomosUno
                key={key}
                titulo={section.titulo}
                texto={section.texto}
                imagen_primaria={section.imagen_primaria}
              />
            );
          case "formas":
            return (
              <Formas
                key={key}
                titulo={section.titulo}
                texto={section.texto}
                tarjetas={toArray(section.tarjetas)}
              />
            );
          case "cada_proyecto": {
            const galeria = toArray(section.imagenes);
            return (
              <CadaProyecto
                key={key}
                titulo={section.titulo}
                subtitulo={section.subtitulo}
                texto={section.texto}
                imagenes={
                  galeria.length > 0 ? galeria : section.imagen_fondo ? [section.imagen_fondo] : []
                }
              />
            );
          }
          case "mi_vida":
            return (
              <MiVida
                key={key}
                titulo={section.titulo}
                texto={section.texto}
                indicadores={toArray(section.indicadores)}
              />
            );
          case "linea_tiempo":
            return (
              <LineaTiempo
                key={key}
                titulo={section.titulo}
                hitos={toArray(section.hitos)}
                mensaje_final={section.mensaje_final}
              />
            );
          case "estilo":
            return (
              <Estilo
                key={key}
                titulo={section.titulo}
                texto={section.texto}
                pregunta={section.pregunta}
                respuesta={section.respuesta}
              />
            );
          case "encuentra_tu_armando":
            return (
              <EncuentraTuArmando
                key={key}
                titulo={section.titulo}
                texto={section.texto}
                boton={section.boton}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
