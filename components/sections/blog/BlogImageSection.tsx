import Image from "next/image";
import type { ACFImage } from "@/lib/types";

type BlogImageSectionProps = {
  imagen?: ACFImage;
  variant?: "default" | "plantilla1";
};

export function BlogImageSection({ imagen, variant = "default" }: BlogImageSectionProps) {
  if (!imagen?.url) return null;

  const figureClass =
    variant === "plantilla1"
      ? "mx-auto my-0 min-w-0 w-full max-w-full overflow-hidden"
      : "mx-auto my-0 min-w-0 max-w-full overflow-hidden";

  return (
    <figure className={figureClass}>
      <Image
        src={imagen.url}
        alt={imagen.alt || ""}
        width={imagen.width ?? 730}
        height={imagen.height ?? 500}
        className="block h-auto w-full"
        sizes="(max-width: 768px) 92vw, calc(730 * var(--fx))"
      />
    </figure>
  );
}
