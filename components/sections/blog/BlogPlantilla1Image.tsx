import Image from "next/image";
import type { ACFImage } from "@/lib/types";

type BlogPlantilla1ImageProps = {
  image?: ACFImage | false | null;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export function acfImageUrl(image?: ACFImage | false | null): ACFImage | null {
  if (!image || !("url" in image) || !image.url) return null;
  return image;
}

export function BlogPlantilla1Image({
  image,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: BlogPlantilla1ImageProps) {
  const resolved = acfImageUrl(image);
  if (!resolved?.url) return null;

  return (
    <div className={`relative min-h-0 w-full overflow-hidden ${className}`}>
      <Image
        src={resolved.url}
        alt={resolved.alt || ""}
        width={resolved.width ?? 800}
        height={resolved.height ?? 600}
        className="block h-full w-full object-cover"
        sizes={sizes}
        priority={priority}
      />
    </div>
  );
}