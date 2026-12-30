"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { EmblaSlider } from "@/components/EmblaSlider";
import { SmartLink } from "@/components/SmartLink";
import { useBreakpoint } from "@/hooks/use-breakpoint";
import { decodeHtmlEntities } from "@/lib/blog-utils";
import type { ACFLink } from "@/lib/types";
import { stripHtml } from "@/lib/utils";

export type WPPost = {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  date: string;
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: {
      source_url: string;
      alt_text?: string;
      media_details?: { width?: number; height?: number };
    }[];
    "wp:term"?: { taxonomy: string; name: string }[][];
    author?: { name?: string }[];
  };
};

type BlogSliderVariant = "dark" | "light";
type BlogSliderLayout = "home" | "classic";

type BlogSliderProps = {
  texto?: string;
  titulo?: string;
  boton?: ACFLink;
  posts: WPPost[];
  variant?: BlogSliderVariant;
  layout?: BlogSliderLayout;
};

function formatDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatChipDate(dateString: string) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  return `${day}.${month}.${year}`;
}

function blogChipColor(category?: string) {
  const name = category?.toLowerCase() ?? "";
  if (name.includes("recomienda") || name.includes("ap ")) return "bg-[#57bee0]";
  return "bg-[#a0b829]";
}

function HomeBlogCard({ post }: { post: WPPost }) {
  const image = post._embedded?.["wp:featuredmedia"]?.[0];
  const category = post._embedded?.["wp:term"]
    ?.flat()
    .find((t) => t.taxonomy === "category")?.name;
  const author = post._embedded?.author?.[0]?.name;
  const excerpt = decodeHtmlEntities(stripHtml(post.excerpt.rendered));
  const chipDate = formatChipDate(post.date);
  const chipLabel = category
    ? `${category.toUpperCase()}${chipDate ? ` | ${chipDate}` : ""}`
    : chipDate || "BLOG";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group box-border flex h-520 w-full min-w-0 flex-col overflow-hidden bg-white p-14 md:flex-row md:gap-24"
    >
      <div className="relative h-220 w-full shrink-0 overflow-hidden md:h-full md:min-h-0 md:flex-1">
        {image?.source_url && (
          <Image
            src={image.source_url}
            alt={image.alt_text || stripHtml(post.title.rendered)}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            sizes="(max-width: 768px) 90vw, 440px"
          />
        )}
      </div>

      <div className="mt-auto flex min-h-0 w-full min-w-0 flex-[0_1_43%] flex-col gap-14 overflow-hidden pb-10 pt-14 md:max-w-360 md:pt-0">
        <div className="flex min-w-0 flex-col gap-8">
          <h3
            className="m-0 min-w-0 break-words font-libre-bodoni text-28 font-normal leading-40 text-[#0B0B0B] md:text-36"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          <span
            className={`inline-flex w-fit px-6 py-3 font-poppins text-10 font-normal uppercase tracking-[0.06em] text-[#0B0B0B] ${blogChipColor(category)}`}
          >
            {chipLabel}
          </span>
        </div>

        <hr className="m-0 h-px w-full border-0 bg-[#0B0B0B]/20" />

        {author && (
          <p className="m-0 font-poppins text-15 font-light leading-20 text-[#0B0B0B]">
            Por {author}
          </p>
        )}

        {excerpt && (
          <p className="m-0 min-w-0 overflow-hidden break-words line-clamp-5 font-poppins text-13 font-light leading-18 text-[#0B0B0B]">
            {excerpt}
          </p>
        )}

        <span className=" inline-flex items-center gap-4 font-poppins text-13 font-light leading-18 text-[#0B0B0B]">
          Ver más
          <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}

// Card única: el fondo oscuro no depende de la variante del section.
function BlogCard({ post }: { post: WPPost }) {
  const image = post._embedded?.["wp:featuredmedia"]?.[0];
  const category = post._embedded?.["wp:term"]
    ?.flat()
    .find((t) => t.taxonomy === "category")?.name;
  const date = formatDate(post.date);
  const author = post._embedded?.author?.[0]?.name;

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full w-full flex-col gap-12 bg-card-dark px-12 pb-16 pt-12 text-white md:flex-row md:gap-16 md:p-20"
    >
      {image?.source_url && (
        <div className="relative min-h-200 shrink-0 overflow-hidden md:w-1/2">
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 80vw, 25vw"
          />
          {category && (
            <span className="absolute left-0 top-0 bg-white px-12 py-6 font-poppins text-14 font-medium not-italic leading-normal text-black md:bottom-16 md:left-0 md:top-auto md:px-16 md:py-8 md:text-14 md:font-normal md:leading-18 md:text-near-black">
              {category}
            </span>
          )}
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {date && (
          <span className="self-start bg-slate px-10 py-4 font-poppins text-12 font-normal leading-18 text-white md:px-12 md:py-5 md:text-14">
            {date}
          </span>
        )}

        <h3
          className="mt-12 font-gotham text-18 font-bold leading-22 text-white md:mt-16 md:text-24 md:leading-28"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />

        {author && (
          <span className="mt-6 font-poppins text-12 font-normal italic leading-18 text-light-gray md:text-14">
            {author}
          </span>
        )}

        <div
          className="mt-14 hidden line-clamp-6 font-poppins text-12 font-normal leading-18 text-white md:mt-20 md:block md:line-clamp-8 md:text-14 md:leading-20"
          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
        />

        <span className="mt-auto pt-12 font-poppins text-12 font-normal leading-24 underline text-white md:pt-16 md:text-14">
          Leer más
        </span>
      </div>
    </Link>
  );
}

/** Los hooks viven en cada variante: aquí solo se elige cuál montar. */
export function BlogSlider({ layout = "classic", ...props }: BlogSliderProps) {
  return layout === "home" ? <HomeBlogSlider {...props} /> : <ClassicBlogSlider {...props} />;
}

type BlogSliderVariantProps = Omit<BlogSliderProps, "layout">;

function HomeBlogSlider({ texto, titulo, boton, posts }: BlogSliderVariantProps) {
  const preTitulo = texto?.trim();
  const mainTitulo = titulo?.trim();

  return (
    <section className="w-full px-15 py-52 md:px-72 md:py-100">
      <div className="mx-auto flex max-w-1440 flex-col gap-24">
        <div className="flex w-full flex-col gap-24">
          <div className="flex flex-col items-start gap-24 md:flex-row md:items-end md:justify-between">
            <div className="flex flex-col items-start gap-12">
              {preTitulo && (
                <p className="m-0 font-poppins text-13 font-light uppercase leading-18 text-[#555555]">
                  {preTitulo}
                </p>
              )}
              {mainTitulo && (
                <h2
                  className="m-0 font-libre-bodoni text-38 font-bold leading-[1.1] text-black md:text-70 md:leading-76"
                  dangerouslySetInnerHTML={{ __html: mainTitulo }}
                />
              )}
            </div>
            {boton && (
              <SmartLink
                link={boton}
                className="inline-flex shrink-0 items-center justify-center rounded-4 border border-[#727272] bg-transparent px-21 py-13 font-poppins text-17 font-light leading-22 text-[#0B0B0B] transition-opacity hover:opacity-80"
              />
            )}
          </div>
          <hr className="m-0 h-px w-full border-0 bg-[#0B0B0B]/15" />
        </div>

        <div className="md:w-[calc(50vw+50%)]">
          <EmblaSlider
            slides={posts}
            slidesPerView={1}
            slideClassName="basis-full! shrink-0 md:basis-880!"
            gap={12}
            align="start"
            loop={false}
            showArrows={false}
            draggable
            renderSlide={(post, index) => (
              <div
                className={`h-full w-full ${index > 0 ? "md:box-content md:border-l md:border-[#0B0B0B]/20 md:pl-12" : ""}`}
              >
                <HomeBlogCard post={post} />
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}

function ClassicBlogSlider({ titulo, boton, posts, variant = "dark" }: BlogSliderVariantProps) {
  const isLight = variant === "light";
  const bp = useBreakpoint();
  const isDesktop = bp === "md" || bp === "lg" || bp === "xl";
  const [activePostIndex, setActivePostIndex] = useState(0);
  const activePost = posts[activePostIndex] ?? posts[0];
  const activeBlogLink = boton && activePost
    ? { ...boton, url: `/blog/${activePost.slug}` }
    : boton;

  const slides = useMemo(
    () =>
      posts.length > 0 && posts.length < 6
        ? Array.from({ length: Math.ceil(6 / posts.length) }, () => posts).flat()
        : posts,
    [posts],
  );

  const plugins = useMemo(
    () => [
      Autoplay({
        delay: 4000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
    [],
  );

  return (
    <section className={`overflow-x-clip ${isLight ? "bg-white" : "bg-slate"}`}>
      <div className="mx-auto max-w-1440 px-16 py-56 md:px-80 md:py-120">
        <div className="flex flex-col gap-40 md:flex-row md:items-start md:justify-between">
          <div className="my-auto flex w-full flex-col items-start gap-25 md:max-w-402">
            {titulo && (
              <h2
                className={`font-gotham text-36 font-bold leading-[1.1] md:text-60 ${
                  isLight ? "text-near-black" : "text-white"
                }`}
                dangerouslySetInnerHTML={{ __html: titulo.trim() }}
              />
            )}
            {activeBlogLink && (
              <SmartLink
                link={activeBlogLink}
                className="hidden h-50 min-w-250 items-center justify-center bg-peach px-24 font-gotham text-18 font-bold text-white transition-opacity hover:opacity-90 md:inline-flex"
              />
            )}
          </div>

          <div className="min-h-398 w-full min-w-0 md:h-396 md:min-h-0 md:w-806">
            <EmblaSlider
              className="w-[calc(100%+16*var(--fx))] md:w-[calc(100%+80*var(--fx)+(100vw-1440*var(--fx))/2)]"
              slides={slides}
              slidesPerView={{ base: 1, md: 2 }}
              viewportClassName="md:[&>div]:!-ml-16"
              slideClassName="max-md:!basis-306 md:!basis-[calc(566*var(--fx))] md:!pl-16"
              slidesToScroll={1}
              gap={isDesktop ? 16 : 25}
              loop
              plugins={plugins}
              showArrows={false}
              onSelectChange={(index) => setActivePostIndex(index % posts.length)}
              renderSlide={(post) => (
                <div className="h-full w-full">
                  <BlogCard key={post.id} post={post} />
                </div>
              )}
            />
          </div>

          {activeBlogLink && (
            <SmartLink
              link={activeBlogLink}
              className="inline-flex h-50 min-w-250 items-center justify-center bg-peach px-24 font-gotham text-18 font-bold text-white transition-opacity hover:opacity-90 md:hidden"
            />
          )}
        </div>
      </div>
    </section>
  );
}
