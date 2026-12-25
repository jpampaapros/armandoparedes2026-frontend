"use client";

import { EmblaSlider } from "@/components/EmblaSlider";
import { BlogPostCard } from "@/components/blog/BlogPostCard";
import type { WPCategory, WPPost } from "@/lib/types";

type BlogPostsCarouselProps = {
  posts: WPPost[];
  preferredCategoryId?: number;
  categoryById: Map<number, WPCategory>;
};

export function BlogPostsCarousel({
  posts,
  preferredCategoryId,
  categoryById,
}: BlogPostsCarouselProps) {
  if (posts.length === 0) {
    return (
      <div className="py-32 text-center font-poppins text-16 text-text-muted">
        No hay entradas para este filtro.
      </div>
    );
  }

  return (
    <EmblaSlider
      slides={posts}
      slidesPerView={1.2}
      slideClassName="min-w-0 shrink-0 basis-[324px]!"
      gap={0}
      align="start"
      loop={false}
      showArrows={false}
      draggable
      viewportClassName="pr-0"
      renderSlide={(post) => (
        <div className="box-border h-full w-[324px] max-w-[324px] shrink-0 border-r border-border-light pl-12 pr-12">
          <BlogPostCard
            post={post}
            variant="carousel"
            preferredCategoryId={preferredCategoryId}
            categoryById={categoryById}
          />
        </div>
      )}
    />
  );
}