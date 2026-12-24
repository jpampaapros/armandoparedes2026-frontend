import { DeliveredCard } from "@/components/DeliveredCard";
import type { Delivered } from "@/lib/types";

type ProyectosEntregadosProps = {
  titulo?: string;
  descripcion?: string;
  entregados: Delivered[];
};

type YearGroup = { year: string; projects: Delivered[] };

/** Máximo de tarjetas por fila en desktop. */
const MAX_PER_ROW = 3;

function groupByYear(entregados: Delivered[]): YearGroup[] {
  const groups = new Map<string, Delivered[]>();
  for (const project of entregados) {
    const year = project.acf?.ano;
    if (!year) continue;
    groups.set(year, [...(groups.get(year) ?? []), project]);
  }

  return [...groups]
    .map(([year, projects]) => ({ year, projects }))
    .sort((a, b) => Number(b.year) - Number(a.year));
}

const countProjects = (years: YearGroup[]) =>
  years.reduce((total, { projects }) => total + projects.length, 0);

/**
 * Bloques de desktop: un año con un solo proyecto se junta con los siguientes
 * mientras quepan en una fila ("2025 - 2024", "2013 - 2011"), para que no quede
 * una tarjeta sola a todo el ancho.
 */
function groupIntoBlocks(years: YearGroup[]): YearGroup[][] {
  const blocks: YearGroup[][] = [];
  for (const group of years) {
    const last = blocks.at(-1);
    if (
      last?.[0].projects.length === 1 &&
      countProjects(last) + group.projects.length <= MAX_PER_ROW
    ) {
      last.push(group);
    } else {
      blocks.push([group]);
    }
  }
  return blocks;
}

/** Columnas (de 6) de cada tarjeta: filas de 3 o 2 que siempre llenan el ancho. */
function getColumnSpan(index: number, total: number): string {
  if (total === 1) return "md:col-span-6";
  const remainder = total % MAX_PER_ROW;
  // Con resto 1 se cierran dos filas de 2 en vez de dejar una tarjeta sola.
  const inRowsOfTwo = remainder === 0 ? 0 : remainder === 2 ? 2 : 4;
  return index >= total - inRowsOfTwo ? "md:col-span-3" : "md:col-span-2";
}

function YearHeading({ children, className }: { children: string; className: string }) {
  return (
    <h3
      className={`m-0 border-b border-[#868686] pb-15 font-poppins text-24 font-medium leading-29 text-[#000] md:pb-13 ${className}`}
    >
      {children}
    </h3>
  );
}

export function ProyectosEntregados({
  titulo,
  descripcion,
  entregados,
}: ProyectosEntregadosProps) {
  const blocks = groupIntoBlocks(groupByYear(entregados));

  if (blocks.length === 0 && !titulo && !descripcion) return null;

  return (
    <section
      data-section="proyectos_entregados"
      className="w-full bg-[#f9f9f9] px-16 pb-16 pt-80 md:bg-white md:px-72 md:py-100"
    >
      <div className="mx-auto flex max-w-1440 flex-col gap-32 md:gap-50">
        {(titulo || descripcion) && (
          <div className="flex flex-col gap-12">
            {titulo && (
              <h2 className="m-0 font-libre-bodoni text-50 font-bold leading-56 text-[#000] md:text-70 md:leading-76">
                {titulo}
              </h2>
            )}
            {descripcion && (
              <div
                className="font-poppins text-17 font-light leading-22 text-[#555555] [&_p]:m-0"
                dangerouslySetInnerHTML={{ __html: descripcion }}
              />
            )}
          </div>
        )}

        <div className="flex flex-col gap-64 md:gap-24">
          {blocks.map((years) => {
            const first = years[0].year;
            const last = years[years.length - 1].year;
            const projects = years.flatMap((group) => group.projects);

            return (
              <div key={first} className="flex flex-col md:gap-14">
                <YearHeading className="hidden md:block">
                  {first === last ? first : `${first} - ${last}`}
                </YearHeading>
                {/* En móvil cada año va por separado; en desktop `contents`
                    deja todas las tarjetas del bloque en la misma grilla. */}
                <div className="flex flex-col gap-64 md:grid md:grid-cols-6 md:gap-12">
                  {years.map((group) => (
                    <div key={group.year} className="flex flex-col gap-16 md:contents">
                      <YearHeading className="md:hidden">{group.year}</YearHeading>
                      {group.projects.map((project) => (
                        <div
                          key={project.id}
                          className={`h-340 min-w-0 md:h-520 ${getColumnSpan(projects.indexOf(project), projects.length)}`}
                        >
                          <DeliveredCard project={project} />
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
