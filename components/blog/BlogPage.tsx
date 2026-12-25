"use client";

import { useMemo } from "react";
import { BlogCategoryChips } from "./BlogCategoryChips";
import { BlogFeaturedSection } from "./BlogFeaturedSection";
import { BlogPagination } from "./BlogPagination";
import { BlogPostCard } from "./BlogPostCard";
import { BlogPostsCarousel } from "./BlogPostsCarousel";
import type { BlogPage as BlogPageData, BlogPageSection, WPCategory, WPPost } from "@/lib/types";

type BlogPageProps = {
  page: BlogPageData | null;
  bannerSection?: BlogPageSection;
  categories: WPCategory[];
  featuredPosts: WPPost[];
  posts: WPPost[];
  carouselPosts: WPPost[];
  currentPage: number;
  totalPages: number;
  selectedCategoryId?: number;
};

export function BlogPage({
  page,
  bannerSection,
  categories,
  featuredPosts,
  posts,
  carouselPosts,
  currentPage,
  totalPages,
  selectedCategoryId,
}: BlogPageProps) {
  const bannerTitle = bannerSection?.banner_title || page?.title?.rendered || "Blog";

  const categoryById = useMemo(
    () => new Map(categories.map((c) => [c.id, c])),
    [categories],
  );

  const showFeatured = featuredPosts.length > 0;

  return (
    <main className="w-full bg-white">
      <section className="bg-white">
        <div className="mx-auto max-w-1440 px-16 pt-52 md:px-72 md:pt-116">
          <h1
            className="m-0 font-libre-bodoni text-36 font-bold leading-40 text-black md:text-70 md:leading-76"
            dangerouslySetInnerHTML={{ __html: bannerTitle }}
          />
          <div className="mt-24 h-px w-full bg-border-light md:mt-30" />
        </div>
      </section>

      {showFeatured && (
        <section className="bg-white">
          <div className="mx-auto max-w-1440 px-16 pt-16 md:px-72 md:pt-24">
            <BlogFeaturedSection posts={featuredPosts} categoryById={categoryById} />
            <div className="h-px w-full bg-border-light" />
          </div>
        </section>
      )}

      <section className="bg-white">
        <div
          className={`mx-auto max-w-1440 px-16 pb-32 md:px-72 md:pb-50 ${showFeatured ? "pt-24 md:pt-30" : "pt-32 md:pt-50"}`}
        >
          <BlogCategoryChips categories={categories} />

          <div className="mt-24 -mr-16 overflow-x-clip md:mr-0 md:hidden">
            <BlogPostsCarousel
              posts={carouselPosts}
              preferredCategoryId={selectedCategoryId}
              categoryById={categoryById}
            />
          </div>

          {posts.length > 0 ? (
            <div className="mt-30 hidden grid-cols-4 md:grid">
              {posts.map((post) => (
                <BlogPostCard
                  key={post.id}
                  post={post}
                  preferredCategoryId={selectedCategoryId}
                  categoryById={categoryById}
                />
              ))}
            </div>
          ) : (
            <div className="hidden py-40 text-center font-poppins text-18 text-text-muted md:block">
              No hay entradas disponibles.
            </div>
          )}
        </div>
      </section>

      {totalPages > 1 && (
        <section className="hidden bg-white pb-52 md:block md:pb-90">
          <div className="mx-auto flex max-w-1440 justify-end px-16 md:px-72">
            <BlogPagination currentPage={currentPage} totalPages={totalPages} />
          </div>
        </section>
      )}
    </main>
  );
}