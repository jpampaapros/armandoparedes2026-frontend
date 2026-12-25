import Image from "next/image";
import Link from "next/link";
import { BlogVerMasLink } from "@/components/blog/BlogVerMasLink";
import {
  blogChipClass,
  blogChipLabel,
  decodeHtmlEntities,
  formatBlogDate,
  getBlogImage,
  pickBlogCategoryName,
} from "@/lib/blog-utils";
import type { WPCategory, WPPost } from "@/lib/types";

export { decodeHtmlEntities, formatBlogDate, getBlogImage };

export type BlogPostCardProps = {
  post: WPPost;
  variant?: "grid" | "carousel";
  preferredCategoryId?: number;
  categoryById?: Map<number, WPCategory>;
};

export function getBlogCategory(post: WPPost): string | undefined {
  return pickBlogCategoryName(post);
}

export function BlogPostCard({
  post,
  variant = "grid",
  preferredCategoryId,
  categoryById,
}: BlogPostCardProps) {
  const image = getBlogImage(post);
  const category = pickBlogCategoryName(
    post,
    preferredCategoryId,
    categoryById ?? new Map(),
  );
  const chip = blogChipLabel(category, post.date);

  const layoutClass =
    variant === "carousel"
      ? "group relative flex h-full w-full max-w-[300px] flex-col gap-24 bg-white py-0"
      : "group relative flex h-full w-full min-w-0 flex-col gap-24 border-border-light bg-white px-0 py-24 md:border-r md:px-12 md:py-30 md:[&:nth-child(4n)]:border-r-0 md:[&:nth-child(4n+1)]:pl-0 md:[&:nth-child(4n)]:pr-0";

  return (
    <Link href={`/blog/${post.slug}`} className={layoutClass}>

      <div className="flex flex-col gap-10">
        <h3
          className="m-0 font-libre-bodoni text-24 font-normal leading-29 text-[#0b0b0b]"
          dangerouslySetInnerHTML={{ __html: post.title.rendered }}
        />
        <span
          className={`inline-flex w-fit px-6 py-3 font-poppins text-10 font-normal uppercase tracking-[0.06em] ${blogChipClass(category)}`}
        >
          {chip}
        </span>
        <div
          className="line-clamp-4 font-poppins text-13 font-light leading-18 text-[#999]"
          dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
        />
        <BlogVerMasLink />
      </div>

      <div className="relative mt-auto aspect-[306/319] w-full overflow-hidden">
        {image?.source_url ? (
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            sizes="(max-width: 768px) 100vw, 25vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-light-gray">
            <span className="text-14 text-text-muted">Sin imagen</span>
          </div>
        )}
      </div>
    </Link>
  );
}