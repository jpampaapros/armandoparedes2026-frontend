"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

type BlogPaginationProps = {
  currentPage: number;
  totalPages: number;
};

function PageNavIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <Image
      src="/icons/nav-arrow-forward.svg"
      alt=""
      width={13}
      height={13}
      className={`size-13 ${direction === "left" ? "rotate-180" : ""}`}
      aria-hidden
    />
  );
}

export function BlogPagination({ currentPage, totalPages }: BlogPaginationProps) {
  const searchParams = useSearchParams();

  function buildHref(page: number): string {
    const params = new URLSearchParams(searchParams.toString());
    if (page <= 1) {
      params.delete("pagina");
    } else {
      params.set("pagina", String(page));
    }
    const query = params.toString();
    return query ? `/blog?${query}` : "/blog";
  }

  if (totalPages <= 1) return null;

  const pages: number[] = [];
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else if (currentPage <= 4) {
    for (let i = 1; i <= 5; i++) pages.push(i);
    pages.push(-1);
    pages.push(totalPages);
  } else if (currentPage >= totalPages - 3) {
    pages.push(1);
    pages.push(-1);
    for (let i = totalPages - 4; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);
    pages.push(-1);
    for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
    pages.push(-1);
    pages.push(totalPages);
  }

  const pageBtnBase =
    "grid size-33 min-w-33 place-items-center rounded-4 border border-solid border-[#727272] font-poppins text-13 font-light leading-18 transition-colors";

  return (
    <nav aria-label="Paginación del blog">
      <div className="flex items-center gap-10">
        {currentPage > 1 ? (
          <Link
            href={buildHref(currentPage - 1)}
            scroll={false}
            className={`${pageBtnBase} bg-transparent text-[#0b0b0b] hover:bg-[#0b0b0b]/5`}
            aria-label="Página anterior"
          >
            <PageNavIcon direction="left" />
          </Link>
        ) : (
          <span
            className={`${pageBtnBase} pointer-events-none bg-transparent text-[#0b0b0b] opacity-40`}
            aria-hidden
          >
            <PageNavIcon direction="left" />
          </span>
        )}

        <ul className="m-0 flex list-none items-center gap-10 p-0">
          {pages.map((page, index) => {
            if (page === -1) {
              return (
                <li key={`ellipsis-${index}`}>
                  <span className="px-4 font-poppins text-13 text-[#0b0b0b]">…</span>
                </li>
              );
            }
            const isActive = page === currentPage;
            return (
              <li key={page}>
                <Link
                  href={buildHref(page)}
                  scroll={false}
                  className={`${pageBtnBase} ${
                    isActive
                      ? "border-[#0b0b0b] bg-[#0b0b0b] text-white"
                      : "bg-transparent text-[#0b0b0b] hover:bg-[#0b0b0b]/5"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {page}
                </Link>
              </li>
            );
          })}
        </ul>

        {currentPage < totalPages ? (
          <Link
            href={buildHref(currentPage + 1)}
            scroll={false}
            className={`${pageBtnBase} bg-transparent text-[#0b0b0b] hover:bg-[#0b0b0b]/5`}
            aria-label="Página siguiente"
          >
            <PageNavIcon direction="right" />
          </Link>
        ) : (
          <span
            className={`${pageBtnBase} pointer-events-none bg-transparent text-[#0b0b0b] opacity-40`}
            aria-hidden
          >
            <PageNavIcon direction="right" />
          </span>
        )}
      </div>
    </nav>
  );
}