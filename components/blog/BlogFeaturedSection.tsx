import Image from "next/image";
import Link from "next/link";
import { BlogVerMasLink } from "@/components/blog/BlogVerMasLink";
import {
  blogChipClass,
  blogChipLabel,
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
}: {
  post: WPPost;
  titleClassName: string;
  categoryById: Map<number, WPCategory>;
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
        className="line-clamp-5 font-poppins text-13 font-light leading-18 text-[#999]"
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
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  priority?: boolean;
}) {
  const image = getBlogImage(post);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex w-full flex-col gap-24 bg-white py-24 md:flex-row md:items-stretch md:gap-24 md:py-0"
    >
      <div className="flex w-full shrink-0 flex-col gap-10 md:w-306">
        <FeaturedCopy
          post={post}
          titleClassName="m-0 font-libre-bodoni text-28 font-normal leading-34 text-[#0b0b0b] md:text-36 md:leading-40"
          categoryById={categoryById}
        />
      </div>
      <div className="relative min-h-220 w-full min-w-0 flex-1 overflow-hidden md:min-h-424">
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
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  priority?: boolean;
}) {
  const image = getBlogImage(post);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full w-full flex-col gap-24 bg-white py-24 md:gap-24 md:py-0"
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
        titleClassName="m-0 font-libre-bodoni text-24 font-normal leading-29 text-[#0b0b0b]"
        categoryById={categoryById}
      />
    </Link>
  );
}

function FeaturedRowDivider() {
  return <div className="my-24 h-px w-full bg-border-light md:my-0" aria-hidden />;
}

export function BlogFeaturedSection({ posts, categoryById }: BlogFeaturedSectionProps) {
  if (posts.length === 0) return null;

  const [first, second, third, fourth] = posts;

  const desktop = (() => {
  if (posts.length === 1 && first) {
    return <FeaturedHero post={first} categoryById={categoryById} priority />;
  }

  if (posts.length === 2 && first && second) {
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

  if (posts.length === 3 && first && second && third) {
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
          <FeaturedHero post={third} categoryById={categoryById} />
        </div>
      </div>
    );
  }

  if (first && second && third && fourth) {
    return (
      <div className="flex flex-col gap-24 md:flex-row md:items-stretch md:gap-0">
        <div className={`flex flex-col ${mainColumnClass}`}>
          <FeaturedHero post={first} categoryById={categoryById} priority />
          <FeaturedRowDivider />
          <FeaturedHero post={second} categoryById={categoryById} />
        </div>
        <div className={`flex flex-col ${sideColumnClass}`}>
          <FeaturedSide post={third} categoryById={categoryById} />
          <FeaturedRowDivider />
          <FeaturedSide post={fourth} categoryById={categoryById} />
        </div>
      </div>
    );
  }

  return null;
  })();

  return (
    <>
      <div className="md:hidden">
        <BlogFeaturedSectionMobile posts={posts} categoryById={categoryById} />
      </div>
      <div className="hidden md:block">{desktop}</div>
    </>
  );
}