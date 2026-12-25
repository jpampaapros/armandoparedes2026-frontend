import { BannerProyecto } from "@/components/sections/proyecto/BannerProyecto";
import { BannerPreLanzamiento } from "@/components/sections/proyecto/BannerPreLanzamiento";
import { Descripcion_y_ficha } from "@/components/sections/proyecto/Descripcion_y_ficha";
import { FichaTecnicaDetallada } from "@/components/sections/proyecto/FichaTecnicaDetallada";
import { QuieroMasInfo } from "@/components/sections/proyecto/QuieroMasInfo";
import { VideoProyecto } from "@/components/sections/proyecto/VideoProyecto";
import { GaleriaProyecto } from "@/components/sections/proyecto/GaleriaProyecto";
import { PlanosProyecto } from "@/components/sections/proyecto/PlanosProyecto";
import { MapaProyecto } from "@/components/sections/proyecto/MapaProyecto";
import { FormularioContacto } from "@/components/sections/FormularioContacto";
import { MasProyectos } from "@/components/sections/MasProyectos";
import { PreguntasFrecuentesProyecto } from "@/components/sections/proyecto/PreguntasFrecuentesProyecto";
import type { LeadContext } from "@/lib/lead";
import type { Project, ProjectSection } from "@/lib/types";
import { acfPlainText, acfTrimmedString, isAcfTrue, projectDistritoName, toArray } from "@/lib/utils";

/** Template de WordPress que usan las páginas de gracias de cada proyecto. */
const GRACIAS_TEMPLATE =
  "page-templates/template-proyectos-interna-gracias.php";

type ProjectSectionMapperProps = {
  sections: ProjectSection[];
  /** Proyecto actual (taxonomía distrito, etc.). */
  project?: Project;
  proyectos?: Project[];
  lead?: LeadContext;
  presupuestos?: string[];
};

export function ProjectSectionMapper({
  sections,
  project,
  proyectos,
  lead,
  presupuestos,
}: ProjectSectionMapperProps) {
  const mergedFichaIndices = new Set<number>();

  const nodes = sections.map((section, index) => {
    if (mergedFichaIndices.has(index)) return null;

    const key = `${section.acf_fc_layout}-${index}`;

    switch (section.acf_fc_layout) {
      case "banner_proyecto":
        return (
          <BannerProyecto
            key={key}
            logo={acfTrimmedString(section.logo)}
            badge={section.badge}
            badge_color={section.badget_color_fondo}
            distrito={acfPlainText(section.distrito) ?? projectDistritoName(project)}
            slides={toArray(section.slides)}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "banner_pre_lanzamiento":
        return (
          <BannerPreLanzamiento
            key={key}
            badge={section.badge}
            slides={toArray(section.slides)}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "descripcion_proyecto": {
        const next = sections[index + 1];
        const fichaSection =
          next?.acf_fc_layout === "ficha_tecnica" ? next : undefined;
        if (fichaSection) mergedFichaIndices.add(index + 1);

        return (
          <Descripcion_y_ficha
            key={key}
            descripcion={{
              titulo: section.titulo,
              descripcion: section.descripcion,
            }}
            ficha={
              fichaSection?.acf_fc_layout === "ficha_tecnica"
                ? {
                    titulo: fichaSection.titulo,
                    color_fondo: fichaSection.color_fondo,
                    color_titulo: fichaSection.color_titulo,
                    color_iconos: fichaSection.color_iconos,
                    color_botones: fichaSection.color_botones,
                    direccion: fichaSection.direccion,
                    pisos: fichaSection.pisos,
                    area: fichaSection.area,
                    dormitorios: fichaSection.dormitorios,
                    brochure: fichaSection.brochure,
                    icono_direccion: fichaSection.icono_direccion,
                    icono_pisos: fichaSection.icono_pisos,
                    icono_area: fichaSection.icono_area,
                    icono_dormitorios: fichaSection.icono_dormitorios,
                  }
                : undefined
            }
            ocultar_en_movil={
              isAcfTrue(section.ocultar_seccion) ||
              (fichaSection != null && isAcfTrue(fichaSection.ocultar_seccion))
            }
          />
        );
      }
      case "ficha_tecnica":
        return (
          <Descripcion_y_ficha
            key={key}
            ficha={{
              titulo: section.titulo,
              color_fondo: section.color_fondo,
              color_titulo: section.color_titulo,
              color_iconos: section.color_iconos,
              color_botones: section.color_botones,
              direccion: section.direccion,
              pisos: section.pisos,
              area: section.area,
              dormitorios: section.dormitorios,
              brochure: section.brochure,
              icono_direccion: section.icono_direccion,
              icono_pisos: section.icono_pisos,
              icono_area: section.icono_area,
              icono_dormitorios: section.icono_dormitorios,
            }}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );

      case "video":
        return (
          <VideoProyecto
            key={key}
            titulo={section.titulo}
            imagen_previa={section.imagen_previa}
            url_youtube={section.url_youtube}
            desactivar_seccion={section.desactivar_seccion}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "galeria":
        return (
          <GaleriaProyecto
            key={key}
            titulo={section.titulo}
            descripcion={section.descripcion}
            tabs={toArray(section.tabs)}
            color_fondo={section.color_fondo}
            color_activo={section.color_activo}
            color_barra_tabs_movil={section.color_barra_tabs_movil}
            color_active_tab_movil={section.color_active_tab_movil}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
            titulo_flotante={section.titulo_flotante}
          />
        );
      case "planos":
        return (
          <PlanosProyecto
            key={key}
            titulo={section.titulo}
            dormitorios={toArray(section.dormitorios)}
            boton_mas_planos={section.boton_mas_planos}
            texto_adicional={section.texto_adicional}
            leyenda={toArray(section.leyenda)}
            color_botones={section.color_botones}
            color_boton_quiero_este_depa={section.color_boton_quiero_este_depa}
            color_titulo={section.color_titulo}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "mapa":
        return (
          <MapaProyecto
            key={key}
            titulo={section.titulo}
            google_maps={section.google_maps}
            imagen={section.imagen}
            latitud={section.latitud}
            longitud={section.longitud}
            ubicaciones={toArray(section.ubicaciones)}
            color_tarjeta={section.color_tarjeta}
            color_box_alrededores={section.color_box_alrededores}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
            color_de_pin={section.color_de_pin}
            color_hover_de_pin={section.color_hover_de_pin}
          />
        );
      case "formulario_contacto":
        return (
          <FormularioContacto
            key={key}
            titulo={section.titulo}
            formulario_id={section.formulario_id}
            color_titulo={section.color_titulo}
            color_boton={section.color_boton}
            lead={lead}
            presupuestos={presupuestos}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "quiero_mas_info":
        return (
          <QuieroMasInfo
            key={key}
            titulo={section.titulo}
            formulario_id={section.formulario_id}
            imagen_fondo={section.imagen_fondo}
            blog_titulo={section.blog_titulo}
            blog_boton={section.blog_boton}
            lead={lead}
            presupuestos={presupuestos}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "preguntas_frecuentes": {
        const preguntas = toArray(section.preguntas).filter((pregunta) =>
          Boolean(pregunta.titulo?.trim() || pregunta.respuesta?.trim()),
        );
        if (preguntas.length === 0) return null;
        return (
          <PreguntasFrecuentesProyecto
            key={key}
            titulo={section.titulo}
            preguntas={preguntas}
            color_boton={section.color_boton}
            color_titulo={section.color_titulo}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
            color_borde={section.color_borde}
          />
        );
      }
      case "mas_proyectos":
        return (
          <MasProyectos
            key={key}
            titulo="Otros Proyectos"
            color_titulo={section.color_titulo}
            proyectos={proyectos?.filter(
              (p) => p.template !== GRACIAS_TEMPLATE,
            )}
            ocultar_en_movil={isAcfTrue(section.ocultar_seccion)}
          />
        );
      case "blog":
        return null;
      default:
        return null;
    }
  });

  return <>{nodes}</>;
}