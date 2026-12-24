import Image from "next/image";
import Link from "next/link";
import { resolveWordPressUrl } from "@/lib/urls";
import type { ACFLink, Delivered } from "@/lib/types";

function sortDeliveredByYear(list: Delivered[]) {
  return [...list].sort((a, b) => {
    const yearA = Number(a.acf?.ano ?? 0);
    const yearB = Number(b.acf?.ano ?? 0);
    if (yearB !== yearA) return yearB - yearA;
    return a.title.rendered.localeCompare(b.title.rendered);
  });
}

function resolveNavLink(
  current: Delivered,
  entregados: Delivered[],
  link?: ACFLink,
  direction: "prev" | "next" = "prev"
): ACFLink | undefined {
  if (link?.url) {
    return link;
  }

  const sorted = sortDeliveredByYear(entregados);
  const index = sorted.findIndex((d) => d.id === current.id);
  if (index === -1) return undefined;

  const neighbor =
    direction === "prev"
      ? sorted[index - 1]
      : sorted[index + 1];

  if (!neighbor) return undefined;

  return {
    title: neighbor.title.rendered,
    url: `/entregados/${neighbor.slug}`,
    target: "",
  };
}

type NavArrowProps = {
  link?: ACFLink;
  icon: string;
  label: string;
};

function NavArrow({ link, icon, label }: NavArrowProps) {
  const image = (
    <Image src={icon} alt="" width={20} height={20} className="block size-18 md:size-19.5" />
  );

  if (!link?.url) {
    return <span className="invisible">{image}</span>;
  }

  return (
    <Link
      href={resolveWordPressUrl(link.url)}
      target={link.target || undefined}
      prefetch={false}
      aria-label={label}
      className="-m-6 p-6 opacity-80 transition-opacity hover:opacity-100"
    >
      {image}
    </Link>
  );
}

type NavegacionProps = {
  current: Delivered;
  entregados: Delivered[];
};

export function Navegacion({ current, entregados }: NavegacionProps) {
  const prev = resolveNavLink(
    current,
    entregados,
    current.acf?.navegacion_anterior,
    "prev"
  );
  const next = resolveNavLink(
    current,
    entregados,
    current.acf?.navegacion_posterior,
    "next"
  );

  const year = current.acf?.ano;

  // En mobile el header fijo mide 80 y el body solo compensa 55: pt-36 = 25 tapados + 11 visibles.
  return (
    <nav
      data-section="navegacion"
      aria-label="Navegación entre proyectos entregados"
      className="flex flex-col gap-9 bg-[#e0e0e0] px-15 pb-23 pt-36 font-poppins md:gap-10 md:px-80 md:pb-24 md:pt-24"
    >
      {/* Móvil: año arriba y título centrado entre las flechas. Desktop: textos a la izquierda y
          las dos flechas juntas a la derecha. */}
      <div className="grid grid-cols-[auto_minmax(0,auto)_auto] items-center justify-center gap-x-30 gap-y-8 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-x-12 md:gap-y-7">
        {year && (
          <p className="col-span-3 m-0 text-center text-12 font-bold leading-17 text-[#999] md:col-span-1 md:text-left md:text-13 md:leading-18">
            {year}
          </p>
        )}
        <div className={`col-start-1 flex md:col-start-2 md:row-start-1 ${year ? "row-start-2 md:row-span-2" : ""}`}>
          <NavArrow link={prev} icon="/icons/nav-arrow-back.svg" label="Proyecto anterior" />
        </div>
        <p
          className={`col-start-2 m-0 text-center text-23 font-bold leading-27 text-[#555] opacity-80 md:col-start-1 md:text-left md:text-24 md:leading-29 md:opacity-100 ${year ? "row-start-2" : "row-start-1"}`}
        >
          {current.title.rendered}
        </p>
        <div className={`col-start-3 flex md:row-start-1 ${year ? "row-start-2 md:row-span-2" : ""}`}>
          <NavArrow link={next} icon="/icons/nav-arrow-forward.svg" label="Proyecto siguiente" />
        </div>
      </div>

      <div className="h-px w-full bg-[#9a9a9a]/60" />
    </nav>
  );
}
