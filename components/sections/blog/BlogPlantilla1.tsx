import { MasProyectos } from "@/components/sections/MasProyectos";
import { BlogPlantilla1Body } from "@/components/sections/blog/BlogPlantilla1Body";
import { BlogPlantillaHero } from "@/components/sections/blog/BlogPlantillaHero";
import type { BlogPost, Project } from "@/lib/types";

const DEFAULT_MAS_PROYECTOS_TITULO = "Proyectos en venta";

type BlogPlantilla1Props = {
  post: BlogPost;
  proyectos: Project[];
};

export function BlogPlantilla1({ post, proyectos }: BlogPlantilla1Props) {
  const acf = post.acf ?? {};

  return (
    <>
      <BlogPlantillaHero post={post} plantilla="plantilla_1" />
      <BlogPlantilla1Body acf={acf} />
      <MasProyectos titulo={DEFAULT_MAS_PROYECTOS_TITULO} proyectos={proyectos} />
    </>
  );
}