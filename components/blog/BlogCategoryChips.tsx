"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { decodeHtmlEntities, filterBlogCategories } from "@/lib/blog-utils";
import type { WPCategory } from "@/lib/types";

type BlogCategoryChipsProps = {
  categories: WPCategory[];
};

export function BlogCategoryChips({ categories }: BlogCategoryChipsProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedSlug = searchParams.get("categoria") || "";
  const options = filterBlogCategories(categories);

  function handleSelect(slug: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (slug && slug !== selectedSlug) {
      params.set("categoria", slug);
    } else {
      params.delete("categoria");
    }
    params.delete("pagina");
    const query = params.toString();
    router.push(query ? `/blog?${query}` : "/blog", { scroll: false });
  }

  if (options.length === 0) return null;

  return (
    <div className="flex flex-col gap-12">
      <p className="m-0 font-poppins text-17 font-bold leading-22 text-[#0b0b0b]">Filtros</p>
      <div className="-mx-16 flex flex-nowrap gap-4 overflow-x-auto px-16 pb-4 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {options.map((category) => {
          const isActive = category.slug === selectedSlug;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => handleSelect(category.slug)}
              className={`shrink-0 cursor-pointer border border-solid border-[#0b0b0b] bg-transparent px-10 py-4 font-poppins text-13 font-light leading-18 text-[#0b0b0b] transition-colors hover:bg-[#0b0b0b]/5 ${
                isActive ? "bg-[#0b0b0b] text-white hover:bg-[#0b0b0b]" : ""
              }`}
            >
              {decodeHtmlEntities(category.name).toUpperCase()}
            </button>
          );
        })}
      </div>
    </div>
  );
}