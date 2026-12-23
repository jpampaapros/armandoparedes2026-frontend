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
    <Image src={icon} alt="" width={20} height={20} className="block size-19.5" />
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

  // En mobile el header fijo mide 80 y el body solo compensa 55: pt-49 = 25 tapados + 24 visibles.
  return (
    <nav
      data-section="navegacion"
      aria-label="Navegación entre proyectos entregados"
      className="flex flex-col gap-10 bg-[#e0e0e0] px-16 pb-24 pt-49 font-poppins md:px-80 md:pt-24"
    >
      <div className="flex items-center gap-10">
        <div className="flex min-w-0 flex-1 flex-col gap-7">
          {year && (
            <p className="m-0 text-13 font-bold leading-18 text-[#999]">{year}</p>
          )}
          <p className="m-0 text-24 font-bold leading-29 text-[#555]">
            {current.title.rendered}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-12">
          <NavArrow link={prev} icon="/icons/nav-arrow-back.svg" label="Proyecto anterior" />
          <NavArrow link={next} icon="/icons/nav-arrow-forward.svg" label="Proyecto siguiente" />
        </div>
      </div>

      <div className="h-px w-full bg-[#9a9a9a]/60" />
    </nav>
  );
}
