import Image from "next/image";
import Link from "next/link";
import { BlogVerMasLink } from "@/components/blog/BlogVerMasLink";
import {
  blogChipClass,
  blogChipLabel,
  buildFeaturedSlots,
  featuredPostsLayoutOrder,
  getBlogImage,
  pickBlogCategoryName,
} from "@/lib/blog-utils";
import { BlogFeaturedSectionMobile } from "@/components/blog/BlogFeaturedSectionMobile";
import type { WPCategory, WPPost } from "@/lib/types";

type BlogFeaturedSectionProps = {
  posts: WPPost[];
  categoryById: Map<number, WPCategory>;
};

const sideColumnClass = "w-full md:w-306 md:shrink-0 md:border-l md:border-border-light md:pl-24";
const mainColumnClass = "min-w-0 flex-1 md:pr-24";

function FeaturedCopy({
  post,
  titleClassName,
  categoryById,
  excerptLines = 4,
}: {
  post: WPPost;
  titleClassName: string;
  categoryById: Map<number, WPCategory>;
  /** Extracto en cards grandes: 4 líneas; columna derecha: 2 (Figma blog). */
  excerptLines?: 2 | 4;
}) {
  const category = pickBlogCategoryName(post, undefined, categoryById);
  const chip = blogChipLabel(category, post.date);

  return (
    <div className="flex flex-col gap-10">
      <h2
        className={titleClassName}
        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
      />
      <span
        className={`inline-flex w-fit px-6 py-3 font-poppins text-10 font-normal uppercase tracking-[0.06em] ${blogChipClass(category)}`}
      >
        {chip}
      </span>
      <div
        className={`[&_p]:m-0 font-poppins text-13 font-light leading-18 text-[#999] ${excerptLines === 2 ? "line-clamp-2" : "line-clamp-4"}`}
        dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
      />
      <BlogVerMasLink />
    </div>
  );
}

function FeaturedHero({
  post,
  categoryById,
  priority,
  desktopImageHeight = 424,
  className,
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  priority?: boolean;
  /** Alto del bloque de imagen en desktop: fila 1 → 424; fila 2 → 580. */
  desktopImageHeight?: 424 | 580;
  className?: string;
}) {
  const image = getBlogImage(post);
  const imageHeightClass =
    desktopImageHeight === 580
      ? "md:h-580 md:min-h-580"
      : "md:min-h-424";

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex w-full flex-col gap-24 bg-white py-24 md:flex-row md:items-stretch md:gap-24 md:py-0 ${className ?? ""}`}
    >
      <div className="flex w-full shrink-0 flex-col gap-10 md:w-306">
        <FeaturedCopy
          post={post}
          titleClassName="m-0 font-libre-bodoni text-28 font-normal leading-34 text-[#0b0b0b] md:text-36 md:leading-40"
          categoryById={categoryById}
        />
      </div>
      <div
        className={`relative min-h-220 w-full min-w-0 flex-1 overflow-hidden ${imageHeightClass}`}
      >
        {image?.source_url ? (
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={priority}
          />
        ) : (
          <div className="flex h-full min-h-220 w-full items-center justify-center bg-light-gray">
            <span className="text-14 text-text-muted">Sin imagen</span>
          </div>
        )}
      </div>
    </Link>
  );
}

function FeaturedSide({
  post,
  categoryById,
  priority,
  className,
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  priority?: boolean;
  className?: string;
}) {
  const image = getBlogImage(post);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex w-full flex-col gap-24 bg-white py-24 md:gap-24 md:py-0 ${className ?? ""}`}
    >
      <div className="relative aspect-[306/319] w-full overflow-hidden">
        {image?.source_url ? (
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none"
            sizes="(max-width: 768px) 100vw, 306px"
            priority={priority}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-light-gray">
            <span className="text-14 text-text-muted">Sin imagen</span>
          </div>
        )}
      </div>
      <FeaturedCopy
        post={post}
        titleClassName="m-0 line-clamp-4 font-libre-bodoni text-24 font-normal leading-29 text-[#0b0b0b]"
        categoryById={categoryById}
        excerptLines={2}
      />
    </Link>
  );
}

function FeaturedRowDivider() {
  return <div className="my-24 h-px w-full shrink-0 bg-border-light md:my-30" aria-hidden />;
}

export function BlogFeaturedSection({ posts, categoryById }: BlogFeaturedSectionProps) {
  if (posts.length === 0) return null;

  const layoutPosts = featuredPostsLayoutOrder(buildFeaturedSlots(posts));
  const [first, second, third, fourth] = layoutPosts;

  const desktop = (() => {
  if (layoutPosts.length === 1 && first) {
    return <FeaturedHero post={first} categoryById={categoryById} priority />;
  }

  if (layoutPosts.length === 2 && first && second) {
    return (
      <div className="flex flex-col gap-24 md:flex-row md:items-stretch md:gap-0">
        <div className={mainColumnClass}>
          <FeaturedHero post={first} categoryById={categoryById} priority />
        </div>
        <div className={sideColumnClass}>
          <FeaturedSide post={second} categoryById={categoryById} priority />
        </div>
      </div>
    );
  }

  if (layoutPosts.length === 3 && first && second && third) {
    return (
      <div className="flex flex-col">
        <div className="flex flex-col gap-24 md:flex-row md:items-stretch md:gap-0">
          <div className={mainColumnClass}>
            <FeaturedHero post={first} categoryById={categoryById} priority />
          </div>
          <div className={sideColumnClass}>
            <FeaturedSide post={second} categoryById={categoryById} />
          </div>
        </div>
        <FeaturedRowDivider />
        <div className={mainColumnClass}>
          <FeaturedHero
            post={third}
            categoryById={categoryById}
            desktopImageHeight={580}
            className="md:pb-30"
          />
        </div>
      </div>
    );
  }

  if (first && second && third && fourth) {
    const sideCellClass = `${sideColumnClass} md:min-w-0`;
    return (
      <div className="flex flex-col gap-24 md:grid md:grid-cols-[minmax(0,1fr)_306px] md:items-start md:gap-x-0 md:gap-y-0">
        <div className={mainColumnClass}>
          <FeaturedHero post={first} categoryById={categoryById} priority />
        </div>
        <div className={sideCellClass}>
          <FeaturedSide post={third} categoryById={categoryById} />
        </div>
        <div className="col-span-full">
          <FeaturedRowDivider />
        </div>
        <div className={mainColumnClass}>
          <FeaturedHero
            post={second}
            categoryById={categoryById}
            desktopImageHeight={580}
            className="md:pb-30"
          />
        </div>
        <div className={sideCellClass}>
          <FeaturedSide post={fourth} categoryById={categoryById} className="md:pb-30" />
        </div>
      </div>
    );
  }

  return null;
  })();

  return (
    <>
      <div className="md:hidden">
        <BlogFeaturedSectionMobile posts={layoutPosts} categoryById={categoryById} />
      </div>
      <div className="hidden md:block">{desktop}</div>
    </>
  );
}