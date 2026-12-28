import type { BlogPost } from "@/lib/types";
import { BlogPlantillaHero } from "@/components/sections/blog/BlogPlantillaHero";

/** @deprecated Usa `BlogPlantillaHero` con `plantilla="plantilla_1"`. */
export function BlogPlantilla1Hero({ post }: { post: BlogPost }) {
  return <BlogPlantillaHero post={post} plantilla="plantilla_1" />;
}