import type { Metadata } from "next";
import { Suspense } from "react";
import { createWordPressRestClient } from "@/lib/wordpress-rest-client";
import { BlogPage } from "@/components/blog/BlogPage";
import type { BlogPage as BlogPageData, BlogPageSection, WPCategory, WPPost } from "@/lib/types";
import { toArray } from "@/lib/utils";

type BlogRouteProps = {
  searchParams: Promise<{ categoria?: string; pagina?: string }>;
};

/** Una fila de 4 columnas en desktop por página. */
const POSTS_PER_PAGE = 4;
const MOBILE_CAROUSEL_MAX = 100;
const FEATURED_MAX = 4;
const BLOG_REVALIDATE_SECONDS = 3600;

function stripHtml(html?: string): string {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function getBannerBlogSection(page: BlogPageData | null): BlogPageSection | undefined {
  return toArray(page?.acf?.sections).find((s) => s.acf_fc_layout === "banner_blog");
}

async function getBlogPage(): Promise<BlogPageData | null> {
  try {
    const wordpress = createWordPressRestClient({
      cache: { revalidate: BLOG_REVALIDATE_SECONDS, tags: ["wordpress-content"] },
    });
    const response = await wordpress.collection<BlogPageData[]>(
      `/wp-json/wp/v2/pages?slug=blog&acf_format=standard&status=publish&_fields=acf,title`,
    );
    return response.data[0] ?? null;
  } catch {
    return null;
  }
}

async function getCategories(): Promise<WPCategory[]> {
  try {
    const wordpress = createWordPressRestClient({
      cache: { revalidate: BLOG_REVALIDATE_SECONDS, tags: ["wordpress-content"] },
    });
    const response = await wordpress.collection<WPCategory[]>(
      "/wp-json/wp/v2/categories?per_page=100&hide_empty=true",
    );
    return response.data;
  } catch {
    return [];
  }
}

async function getFeaturedStickyPosts(): Promise<WPPost[]> {
  try {
    const wordpress = createWordPressRestClient({
      cache: { revalidate: BLOG_REVALIDATE_SECONDS, tags: ["wordpress-content"] },
    });
    const params = new URLSearchParams({
      sticky: "true",
      per_page: String(FEATURED_MAX),
      orderby: "date",
      order: "desc",
      _embed: "1",
    });

    const response = await wordpress.collection<WPPost[]>(
      `/wp-json/wp/v2/posts?${params.toString()}`,
    );
    return response.data;
  } catch {
    return [];
  }
}

async function fetchPostsPage({
  page,
  perPage,
  categoryId,
  excludeIds,
}: {
  page: number;
  perPage: number;
  categoryId?: number;
  excludeIds: number[];
}): Promise<{ posts: WPPost[]; totalPages: number }> {
  try {
    const wordpress = createWordPressRestClient({
      cache: { revalidate: BLOG_REVALIDATE_SECONDS, tags: ["wordpress-content"] },
    });
    const params = new URLSearchParams();
    params.set("per_page", String(perPage));
    params.set("page", String(page));
    params.set("_embed", "1");
    if (categoryId) params.set("categories", String(categoryId));
    if (excludeIds.length > 0) params.set("exclude", excludeIds.join(","));

    const response = await wordpress.collection<WPPost[]>(
      `/wp-json/wp/v2/posts?${params.toString()}`,
    );
    return { posts: response.data, totalPages: response.totalPages };
  } catch {
    return { posts: [], totalPages: 1 };
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBlogPage();
  const banner = getBannerBlogSection(page);
  const title = stripHtml(page?.title?.rendered);
  return {
    title: title ? `${title} | Armando Paredes` : "Blog | Armando Paredes",
    description: stripHtml(banner?.banner_description) || "Noticias y artículos de Armando Paredes.",
  };
}

export default async function BlogRoute({ searchParams }: BlogRouteProps) {
  const { categoria, pagina } = await searchParams;
  const page = await getBlogPage();
  const categories = await getCategories();
  const bannerSection = getBannerBlogSection(page);
  const selectedCategory = categories.find((c) => c.slug === categoria);
  const currentPage = Math.max(1, Number(pagina) || 1);

  const featuredPosts = await getFeaturedStickyPosts();
  const excludeIds = featuredPosts.map((p) => p.id);

  const [{ posts, totalPages }, { posts: carouselPosts }] = await Promise.all([
    fetchPostsPage({
      page: currentPage,
      perPage: POSTS_PER_PAGE,
      categoryId: selectedCategory?.id,
      excludeIds,
    }),
    fetchPostsPage({
      page: 1,
      perPage: MOBILE_CAROUSEL_MAX,
      categoryId: selectedCategory?.id,
      excludeIds,
    }),
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen bg-white" aria-busy="true" />}>
      <BlogPage
        page={page}
        bannerSection={bannerSection}
        categories={categories}
        featuredPosts={featuredPosts}
        posts={posts}
        carouselPosts={carouselPosts}
        currentPage={currentPage}
        totalPages={totalPages}
        selectedCategoryId={selectedCategory?.id}
      />
    </Suspense>
  );
}