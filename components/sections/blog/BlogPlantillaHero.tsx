import Image from "next/image";
import Link from "next/link";
import {
  blogChipClass,
  blogChipLabel,
  getBlogImage,
  pickBlogCategoryFromBlogPost,
} from "@/lib/blog-utils";
import type { BlogPlantillaTipo, BlogPost } from "@/lib/types";

type BlogPlantillaHeroProps = {
  post: BlogPost;
  plantilla: Extract<BlogPlantillaTipo, "plantilla_1" | "plantilla_2">;
};

export function BlogPlantillaHero({ post, plantilla }: BlogPlantillaHeroProps) {
  const image = getBlogImage(post);
  const category = pickBlogCategoryFromBlogPost(post);
  const chip = blogChipLabel(category, post.date);
  const isPlantilla2 = plantilla === "plantilla_2";

  return (
    <section
      data-section={`blog_${plantilla}_hero`}
      className="relative flex h-[min(672px,92svh)] min-h-[420px] w-full flex-col justify-end overflow-hidden md:h-[672px]"
    >
      {image?.source_url ? (
        <Image
          src={image.source_url}
          alt={image.alt_text || ""}
          fill
          priority
          className="object-cover object-[center_15%] md:object-[center_20%]"
          sizes="100vw"
        />
      ) : (
        <div className="absolute inset-0 bg-near-black" aria-hidden />
      )}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-black to-[107.72%]"
        aria-hidden
      />
      <div className="relative z-10 flex w-full flex-col gap-24 px-16 pb-40 pt-90 md:px-72 md:pb-48 md:pt-90">
        <Link
          href="/blog"
          className="inline-flex w-fit items-center gap-4 rounded-4 bg-[#f9f9f9] px-14 py-8 font-poppins text-13 font-light leading-18 text-near-black transition-opacity hover:opacity-80"
        >
          <Image
            src="/icons/arrow-back.svg"
            alt=""
            width={13}
            height={13}
            className="h-13 w-13 shrink-0"
            aria-hidden
          />
          Volver al Blog
        </Link>
        <div className="flex flex-col gap-20">
          <h1
            className={
              isPlantilla2
                ? "m-0 max-w-[954px] font-libre-bodoni text-36 font-bold leading-40 text-white md:text-50 md:leading-58"
                : "m-0 max-w-[954px] font-libre-bodoni text-40 font-bold leading-44 text-white md:text-70 md:leading-76"
            }
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          {chip ? (
            <p
              className={`m-0 inline-flex w-fit px-6 py-3 font-poppins text-10 font-normal leading-14 tracking-[0.06em] ${blogChipClass(category)}`}
            >
              {chip}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}