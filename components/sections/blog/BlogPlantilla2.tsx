import { MasProyectos } from "@/components/sections/MasProyectos";
import { BlogPlantilla2Body } from "@/components/sections/blog/BlogPlantilla2Body";
import { BlogPlantillaHero } from "@/components/sections/blog/BlogPlantillaHero";
import type { BlogPost, Project } from "@/lib/types";

const DEFAULT_MAS_PROYECTOS_TITULO = "Proyectos en venta";

type BlogPlantilla2Props = {
  post: BlogPost;
  proyectos: Project[];
};

export function BlogPlantilla2({ post, proyectos }: BlogPlantilla2Props) {
  const acf = post.acf ?? {};

  return (
    <>
      <BlogPlantillaHero post={post} plantilla="plantilla_2" />
      <BlogPlantilla2Body acf={acf} />
      <MasProyectos titulo={DEFAULT_MAS_PROYECTOS_TITULO} proyectos={proyectos} />
    </>
  );
}