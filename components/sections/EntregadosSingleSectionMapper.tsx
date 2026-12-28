import { Detalle } from "@/components/sections/entregados/Detalle";
import { Galeria } from "@/components/sections/entregados/Galeria";
import { Navegacion } from "@/components/sections/entregados/Navegacion";
import { ProyectosVentaEntregados } from "@/components/sections/entregados/ProyectosVentaEntregados";
import type { Delivered, EntregadosSingleSection, Project } from "@/lib/types";
import { selectByPostObject, stripHtml, toArray } from "@/lib/utils";

function withoutGracias(projects: Project[]) {
  return projects.filter((project) => {
    const title = stripHtml(project.title?.rendered);
    const name = project.slug.replace(/-/g, " ");
    return !/\bgracias\b/i.test(`${title} ${name}`);
  });
}

type EntregadosSingleSectionMapperProps = {
  current: Delivered;
  entregados: Delivered[];
  sections: EntregadosSingleSection[];
  proyectos: Project[];
};

export function EntregadosSingleSectionMapper({
  current,
  entregados,
  sections,
  proyectos,
}: EntregadosSingleSectionMapperProps) {
  const detalle = sections.find((section) => section.acf_fc_layout === "detalle");
  const banner = sections.find((section) => section.acf_fc_layout === "banner");

  // El bloque "banner" se está retirando del CMS: sus campos pasaron a "detalle". Mientras un
  // proyecto no tenga la descripción cargada en "detalle", se completa con lo que quede en "banner".
  const migrado = Boolean(stripHtml(detalle?.descripcion));
  const imagenes = [...toArray(detalle?.imagen), ...(!migrado && banner?.imagen ? [banner.imagen] : [])]
    .filter((imagen, i, todas) => imagen?.url && todas.findIndex(({ url }) => url === imagen.url) === i);

  // Sin migrar, "detalle" va después de la galería: el hero toma el lugar del primero de los dos.
  const heroIndex = sections.findIndex(
    ({ acf_fc_layout }) => acf_fc_layout === "detalle" || acf_fc_layout === "banner",
  );

  return (
    <>
      <Navegacion current={current} entregados={entregados} />
      {sections.map((section, index) => {
        switch (section.acf_fc_layout) {
          case "banner":
          case "detalle":
            if (index !== heroIndex) return null;
            return (
              <Detalle
                key="detalle"
                titulo={detalle?.titulo || current.title.rendered}
                ano={current.acf?.ano}
                distrito={detalle?.distrito || current.acf?.distrito}
                descripcion={migrado ? detalle?.descripcion : banner?.descripcion}
                imagenes={imagenes}
                ficha={detalle}
                brochure={detalle?.brochure}
                // El `color_fondo` de los no migrados es el gris de la sección anterior.
                color_fondo={(migrado && detalle?.color_fondo) || current.acf?.color_barra_navegacion}
              />
            );
          case "galeria": {
            const fotos = toArray(section.fotos).filter(({ imagen }) => imagen && imagen.url);
            return (
              <Galeria
                key={`${section.acf_fc_layout}-${index}`}
                fotos={fotos.length > 0 ? fotos : toArray(section.imagenes).map((imagen) => ({ imagen }))}
              />
            );
          }
          case "proyectos_venta":
            return (
              <ProyectosVentaEntregados
                key={`${section.acf_fc_layout}-${index}`}
                subtitulo={section.subtitulo}
                titulo={section.titulo}
                proyectos={withoutGracias(selectByPostObject(proyectos, section.post))}
              />
            );
          default:
            return null;
        }
      })}
    </>
  );
}
