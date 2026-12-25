import Image from "next/image";
import Link from "next/link";
import { BlogVerMasLink } from "@/components/blog/BlogVerMasLink";
import {
  blogChipClass,
  blogChipLabel,
  getBlogImage,
  pickBlogCategoryName,
} from "@/lib/blog-utils";
import type { WPCategory, WPPost } from "@/lib/types";

type BlogFeaturedSectionMobileProps = {
  posts: WPPost[];
  categoryById: Map<number, WPCategory>;
};

function MobileDivider() {
  return <div className="my-24 h-px w-full bg-border-light" aria-hidden />;
}

function MobileCopy({
  post,
  categoryById,
  size,
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  size: "large" | "compact";
}) {
  const category = pickBlogCategoryName(post, undefined, categoryById);
  const chip = blogChipLabel(category, post.date);
  const titleClass =
    size === "large"
      ? "m-0 font-libre-bodoni text-36 font-normal leading-40 text-[#0b0b0b]"
      : "m-0 font-libre-bodoni text-24 font-normal leading-29 text-[#0b0b0b]";

  return (
    <div className="flex flex-col gap-10">
      <h2 className={titleClass} dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
      <span
        className={`inline-flex w-fit px-6 py-3 font-poppins text-10 font-normal uppercase tracking-[0.06em] ${blogChipClass(category)}`}
      >
        {chip}
      </span>
      <div
        className={`font-poppins text-13 font-light leading-18 text-[#999] ${size === "large" ? "line-clamp-5" : "line-clamp-4"}`}
        dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
      />
      <BlogVerMasLink />
    </div>
  );
}

function MobileFeaturedFull({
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
    <Link href={`/blog/${post.slug}`} className="group flex w-full flex-col">
      <div className="relative aspect-[408/270] w-full overflow-hidden">
        {image?.source_url ? (
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover"
            sizes="100vw"
            priority={priority}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-light-gray text-14 text-text-muted">
            Sin imagen
          </div>
        )}
      </div>
      <div className="pt-24">
        <MobileCopy post={post} categoryById={categoryById} size="large" />
      </div>
    </Link>
  );
}

function MobileFeaturedCompact({
  post,
  categoryById,
  priority,
  withDivider,
}: {
  post: WPPost;
  categoryById: Map<number, WPCategory>;
  priority?: boolean;
  withDivider?: boolean;
}) {
  const image = getBlogImage(post);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`group flex h-full min-w-0 flex-col ${withDivider ? "border-l border-border-light pl-16" : "pr-8"}`}
    >
      <div className="relative aspect-[188/140] w-full overflow-hidden">
        {image?.source_url ? (
          <Image
            src={image.source_url}
            alt={image.alt_text || post.title.rendered}
            fill
            className="object-cover"
            sizes="50vw"
            priority={priority}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-light-gray text-12 text-text-muted">
            Sin imagen
          </div>
        )}
      </div>
      <div className="pt-16">
        <MobileCopy post={post} categoryById={categoryById} size="compact" />
      </div>
    </Link>
  );
}

export function BlogFeaturedSectionMobile({ posts, categoryById }: BlogFeaturedSectionMobileProps) {
  if (posts.length === 0) return null;

  const [first, second, third, fourth] = posts;

  if (posts.length === 1 && first) {
    return <MobileFeaturedFull post={first} categoryById={categoryById} priority />;
  }

  if (posts.length === 2 && first && second) {
    return (
      <div className="flex flex-col">
        <MobileFeaturedFull post={first} categoryById={categoryById} priority />
        <MobileDivider />
        <MobileFeaturedFull post={second} categoryById={categoryById} />
      </div>
    );
  }

  if (posts.length === 3 && first && second && third) {
    return (
      <div className="flex flex-col">
        <MobileFeaturedFull post={first} categoryById={categoryById} priority />
        <MobileDivider />
        <MobileFeaturedFull post={second} categoryById={categoryById} />
        <MobileDivider />
        <MobileFeaturedCompact post={third} categoryById={categoryById} />
      </div>
    );
  }

  if (first && second && third && fourth) {
    return (
      <div className="flex flex-col">
        <MobileFeaturedFull post={first} categoryById={categoryById} priority />
        <MobileDivider />
        <MobileFeaturedFull post={second} categoryById={categoryById} />
        <MobileDivider />
        <div className="grid grid-cols-2 pt-24">
          <MobileFeaturedCompact post={third} categoryById={categoryById} />
          <MobileFeaturedCompact post={fourth} categoryById={categoryById} withDivider />
        </div>
      </div>
    );
  }

  return null;
}