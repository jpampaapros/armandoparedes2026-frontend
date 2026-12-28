import { notFound } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import type { Metadata } from "next";
import { createWordPressRestClient } from "@/lib/wordpress-rest-client";
import { BlogHeader } from "@/components/sections/blog/BlogHeader";
import { BlogCategoryFilter } from "@/components/blog/BlogCategoryFilter";
import { BlogPlantilla1 } from "@/components/sections/blog/BlogPlantilla1";
import { BlogPlantilla2 } from "@/components/sections/blog/BlogPlantilla2";
import type { BlogPlantillaTipo, Project } from "@/lib/types";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const wordpress = createWordPressRestClient({
  cache: { revalidate: 3600, tags: ["wordpress-content"] },
});

const CLASSIC_BLOG_CONTENT_CLASS =
  "min-w-0 max-w-full font-poppins text-16 font-normal leading-[1.6] text-near-black md:text-18 md:leading-[1.7] [&_p]:m-0 [&_p+p]:mt-16 [&_ul]:mt-16 [&_ul]:list-disc [&_ul]:pl-24 [&_ol]:mt-16 [&_ol]:list-decimal [&_ol]:pl-24 [&_li]:mb-8 [&_strong]:font-semibold [&_em]:italic [&_a]:text-peach [&_a]:underline [&_h2]:mt-32 [&_h2]:text-24 [&_h2]:font-semibold [&_h3]:mt-24 [&_h3]:text-20 [&_h3]:font-semibold [&_img]:mx-auto [&_img]:my-24 [&_img]:block [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-10 [&_figure]:mx-auto [&_figure]:my-24 [&_figure]:max-w-full [&_figure]:overflow-hidden [&_figcaption]:mt-8 [&_figcaption]:text-14 [&_figcaption]:text-near-black/60";

function normalizePlantilla(value?: string): BlogPlantillaTipo {
  if (value === "plantilla_1" || value === "plantilla_2") return value;
  return "sin_plantilla";
}

async function getProjects(): Promise<Project[]> {
  try {
    const response = await wordpress.collection<Project[]>(
      "/wp-json/wp/v2/proyectos?per_page=100&acf_format=standard&_embed=1",
    );
    return response.data;
  } catch {
    return [];
  }
}

export async function generateStaticParams() {
  const posts = await wordpress.getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

function stripHtml(html?: string): string {
  if (!html) return "";
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await wordpress.getBlogPostBySlug(slug);
  const title = post?.title?.rendered;
  return {
    title: title ? `${stripHtml(title)} | Blog | Armando Paredes` : "Blog | Armando Paredes",
    description: stripHtml(post?.excerpt?.rendered).slice(0, 160) || undefined,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await wordpress.getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const categories = await wordpress.getBlogCategories();
  const plantilla = normalizePlantilla(post.acf?.tipo_de_plantilla);

  if (plantilla === "plantilla_1" || plantilla === "plantilla_2") {
    const proyectos = await getProjects();
    return (
      <main className="w-full bg-white">
        {plantilla === "plantilla_1" ? (
          <BlogPlantilla1 post={post} proyectos={proyectos} />
        ) : (
          <BlogPlantilla2 post={post} proyectos={proyectos} />
        )}
      </main>
    );
  }

  let body: ReactNode;
  switch (plantilla) {
    case "sin_plantilla":
    default:
      body = (
        <div
          className={CLASSIC_BLOG_CONTENT_CLASS}
          dangerouslySetInnerHTML={{ __html: post.content?.rendered ?? "" }}
        />
      );
      break;
  }

  return (
    <main className="w-full bg-white">
      <article className="mx-auto min-w-0 w-382 overflow-hidden py-40 md:w-full md:px-355 md:py-80">
        <BlogHeader
          post={post}
          categoryFilter={
            <div key="blog-category-filter" className="hidden shrink-0 md:w-326">
              <Suspense
                fallback={
                  <div className="h-52 w-full rounded-10 border border-border-light bg-white md:w-326" />
                }
              >
                <BlogCategoryFilter categories={categories} />
              </Suspense>
            </div>
          }
        />
        <div className="mt-32 md:mt-48">{body}</div>
      </article>
    </main>
  );
}