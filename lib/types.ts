/**
 * ACF devuelve `false` —no `[]`— cuando un repeater o un flexible content está vacío.
 * Modelarlo en el tipo obliga a normalizar con `toArray()` antes de iterar, en vez de
 * confiar en defaults `= []` o en `??`, que sólo cubren `undefined`/`null`.
 */
export type ACFList<T> = T[] | false;

export type ACFLink = {
  title?: string;
  url?: string;
  target?: string;
};

export type ACFImage = {
  ID?: number;
  id?: number;
  url?: string;
  alt?: string;
  width?: number;
  height?: number;
  /** Recortes generados por WP: `sizes.large` es la URL, `sizes["large-width"]` su ancho. */
  sizes?: Record<string, string | number>;
};

/**
 * Un campo "post object" de ACF llega como el WP_Post en bruto —no con el shape del
 * REST—, así que el id vive en `ID` y el slug en `post_name`. Con `multiple` activo
 * viene como array y `false` cuando no hay nada seleccionado.
 */
export type ACFPostObject = {
  ID?: number;
  id?: number;
  post_title?: string;
  post_name?: string;
  post_type?: string;
};

export type ACFIndicator = {
  numero?: string;
  texto?: string;
  ubicacion?: string;
  /** URL del icono desde ACF (cadena, no objeto imagen). */
  icono?: string;
};

/**
 * Envoltorio común de una página de WordPress cuyo contenido vive en un flexible
 * content de ACF. Sólo varían dos cosas entre páginas: la unión de secciones y si
 * el campo se expone como `acf` o como `acf_full`, así que ambas son parámetros.
 *
 * La clave va opcional porque WP la omite cuando el `_fields` de la petición no la
 * pide, y las secciones son `ACFList` porque ACF devuelve `false` —no `[]`— al estar
 * vacías: normaliza siempre con `toArray()`.
 */
export type WordPressPage<
  TSection,
  TKey extends "acf" | "acf_full" = "acf_full",
> = { id: number; title: { rendered: string } } & {
  [K in TKey]?: { sections?: ACFList<TSection> };
};

export type HomeBannerSlide = {
  titulo?: string;
  imagen?: ACFImage;
  /** Versión vertical/móvil del slide; en desktop se usa `imagen`. */
  imagen_mobile?: ACFImage;
  tipo_medio?: "imagen" | "video";
  video?: { url?: string; mime_type?: string } | false;
  /** Video para viewport menor a md (767px); si falta, se usa `video`. */
  video_mobile?: { url?: string; mime_type?: string } | false;
  /** URL a la que apunta el slide; vacío o ausente = slide sin enlace. */
  enlace?: string;
  titulo_video?: string;
  subtitulo_video?: string;
  boton_video?: ACFLink;
};

export type HomeSection =
  | { acf_fc_layout: "banner"; titulo?: string; imagen?: ACFImage; banner_titulos?: ACFList<{ titulo?: string }>; banner_imagenes?: ACFList<HomeBannerSlide>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "espacios"; titulo?: string; subtitulo?: string; indicadores?: ACFList<ACFIndicator>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"  }
  | { acf_fc_layout: "proyectos_venta"; pre_titulo?: string; titulo?: string; post?: ACFList<ACFPostObject>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "quien_es_armando"; titulo?: string; imagen_fondo?: ACFImage; descripcion?: string; boton?: ACFLink; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"  }
  | { acf_fc_layout: "proyectos_entregados"; texto?: string; subtitulo?: string; boton?: ACFLink; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"  }
  | { acf_fc_layout: "amigos_beneficios"; titulo?: string; descripcion?: string; boton?: ACFLink; color_fondo?: string; fondo?: string | ACFImage | false | null; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "blog"; texto?: string; titulo?: string; boton?: ACFLink; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"  }
  | { acf_fc_layout: "quiero_mas_informacion"; titulo?: string; adorno?: string | ACFImage | false | null; texto?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "preguntas_frecuentes"; titulo?: string; preguntas?: ACFList<ContactoPregunta>; color_titulo?: string; color_boton?: string; color_borde?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" };

export type GraciasPageSection =
  | { acf_fc_layout: "banner_gracias"; titulo?: string; descripcion?: string; imagen_de_fondo?: ACFImage }
  | { acf_fc_layout: "proyectos_venta"; titulo?: string; post?: ACFList<ACFPostObject> }
  | { acf_fc_layout: "blog"; titulo?: string; boton?: ACFLink };

export type EntregadosPageSection =
  | {
      acf_fc_layout: "banner";
      titulo?: string;
      descripcion?: string;
      /** Campo galería de ACF. */
      imagen?: ACFList<ACFImage>;
    }
  | { acf_fc_layout: "proyectos_entregados"; titulo?: string; descripcion?: string };

export type EntregadosGaleriaImagen = {
  imagen?: ACFImage;
};

/** Foto de la galería de un proyecto entregado. */
export type EntregadoFoto = { imagen?: ACFImage | false; titulo?: string; descripcion?: string };

export type EntregadosSingleSection =
  | { acf_fc_layout: "banner"; titulo?: string; descripcion?: string; imagen?: ACFImage }
  /** `imagenes` es la galería anterior, sin textos: se usa mientras `fotos` esté vacío. */
  | { acf_fc_layout: "galeria"; fotos?: ACFList<EntregadoFoto>; imagenes?: ACFList<ACFImage> }
  | {
      acf_fc_layout: "detalle";
      icono_direccion?: ACFImage;
      icono_direccion1?: ACFImage;
      icono_pisos?: ACFImage;
      icono_area?: ACFImage;
      icono_dormitorios?: ACFImage;
      icono_fecha?: ACFImage;
      imagen?: ACFList<ACFImage>;
      titulo?: string;
      distrito?: string;
      descripcion?: string;
      direccion?: string;
      pisos?: string;
      area?: string;
      dormitorios?: string;
      fecha?: string;
      brochure?: ACFLink;
      color_fondo?: string;
      color_titulo?: string;
      color_texto?: string;
      color_iconos?: string;
    }
  | { acf_fc_layout: "proyectos_venta"; subtitulo?: string; titulo?: string; post?: ACFList<ACFPostObject> };

export type ProyectosPageSection =
  | { acf_fc_layout: "banner"; titulo?: string; imagen?: ACFImage; video?: string }
  | { acf_fc_layout: "proyectos_en_venta"; pre_titulo?: string; titulo?: string; post?: ACFList<ACFPostObject> };

export type ProjectSlide = {
  imagen?: ACFImage;
  /** Versión vertical/móvil del slide; en desktop se usa `imagen`. */
  imagen_mobile?: ACFImage | false;
};

export type ProjectTipologia = {
  titulo?: string;
  imagen?: ACFImage;
  nombre?: string;
  descripcion?: string;
  area_techada?: string;
  area_libre?: string;
  area_total?: string;
  boton?: ACFLink;
};

export type ProjectDormitorio = {
  numero?: string;
  tipologias?: ACFList<ProjectTipologia>;
};

export type ProjectGaleriaTab = {
  titulo?: string;
  descripcion?: string;
  imagenes?: ACFList<{ imagen?: ACFImage }>;
};

export type ProjectMapaUbicacion = {
  nombre?: string;
  icono?: ACFImage;
  latitud?: number | string;
  longitud?: number | string;
  minutos?: string;
};

export type ProjectLeyendaItem = {
  etiqueta?: string;
  valor?: string;
};

/**
 * Grupo "Cotizador" del proyecto: opciones del formulario y los identificadores
 * con los que el lead se registra en Sperant.
 */
export type ProjectCotizador = {
  valores_de_presupuesto?: ACFList<{ valor?: string }>;
  pagina_de_gracias?: ACFPostObject | number | false | null;
  /** project_id en Sperant. */
  api_project_related?: string | number;
  /** input_channel_id en Sperant. */
  api_input_channel_ids?: string | number;
  /** source_id en Sperant. */
  api_source_id?: string | number;
  /** interest_type_id en Sperant, el "nivel" de interés. */
  api_nivel_id?: string | number;
};

export type ProjectRecorridoVirtualMenu = {
  opcion?: string;
  imagen?: ACFImage;
};

export type ProjectSection =
  | { acf_fc_layout: "banner_proyecto"; logo?: string | false; badge?: string; badget_color_fondo?: string; distrito?: string; slides?: ACFList<ProjectSlide>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "descripcion_proyecto"; titulo?: string; descripcion?: string; descripcion_simple?: string; imagen?: ACFImage; cambiar_lado?: boolean; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "ficha_tecnica"; color_iconos?: string; titulo?: string; color_fondo?: string; color_titulo?: string; color_botones?: string; color_texto_botones?: string; direccion?: string; pisos?: string; area?: string; dormitorios?: string; brochure?: ACFLink; planos?: ACFLink; icono_direccion?: ACFImage; icono_pisos?: ACFImage; icono_area?: ACFImage; icono_dormitorios?: ACFImage; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "ficha_tecnica_detallada"; imagen?: ACFImage; titulo?: string; info?: ACFList<{ icono?: ACFImage; texto?: string }>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "video"; titulo?: string; imagen_previa?: ACFImage; url_youtube?: string; desactivar_seccion?: boolean; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "galeria"; titulo?: string; descripcion?: string; tabs?: ACFList<ProjectGaleriaTab>; color_fondo?: string; color_activo?: string; color_barra_tabs_movil?: string; color_active_tab_movil?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"; titulo_flotante?: string }
  | { acf_fc_layout: "recorrido_virtual"; titulo_seccion?: string; subtitulo_seccion?: string; titulo_recorrido?:string; subtitulo_recorrido?: string; menu?: ACFList<ProjectRecorridoVirtualMenu>;ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "planos"; titulo?: string; dormitorios?: ACFList<ProjectDormitorio>; boton_mas_planos?: ACFLink; texto_adicional?: string; leyenda?: ACFList<ProjectLeyendaItem>; color_botones?: string, color_boton_quiero_este_depa?: string, color_titulo?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "mapa"; titulo?: string; google_maps?: string; imagen?: ACFImage; latitud?: number | string; longitud?: number | string; ubicaciones?: ACFList<ProjectMapaUbicacion>; color_tarjeta?: string; color_box_alrededores?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"; color_de_pin?: string; color_hover_de_pin?: string }
  | {
      acf_fc_layout: "formulario_contacto";
      titulo?: string;
      texto?: string;
      adorno?: string | ACFImage | false | null;
      formulario_id?: string | number;
      color_titulo?: string;
      color_boton?: string;
      ocultar_seccion?: boolean | 0 | 1 | "0" | "1";
    }
  | { acf_fc_layout: "quiero_mas_info"; titulo?: string; formulario_id?: string | number; imagen_fondo?: ACFImage; blog_titulo?: string; blog_boton?: ACFLink; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "banner_pre_lanzamiento"; badge?: string; slides?: ACFList<{ imagen_fondo?: ACFImage; titulo?: string; descripcion?: string }>; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | {
      acf_fc_layout: "mas_proyectos";
      titulo?: string;
      texto?: string;
      adorno?: string | ACFImage | false | null;
      color_titulo?: string;
      ocultar_seccion?: boolean | 0 | 1 | "0" | "1";
    }
  | { acf_fc_layout: "blog"; titulo?: string; boton?: ACFLink; ocultar_seccion?: boolean | 0 | 1 | "0" | "1" }
  | { acf_fc_layout: "preguntas_frecuentes"; titulo?: string; preguntas?: ACFList<ContactoPregunta>; color_boton?: string; color_titulo?: string; ocultar_seccion?: boolean | 0 | 1 | "0" | "1"; color_borde?: string};

export type WPTerm = {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
};

export type WPMedia = {
  id: number;
  source_url: string;
  alt_text?: string;
  media_details?: {
    width?: number;
    height?: number;
    sizes?: Record<string, { source_url?: string } | undefined>;
  };
};

export type Project = {
  id: number;
  slug: string;
  title: { rendered: string };
  /** Template asignado en WordPress (ej. "page-templates/template-gracias.php"). */
  template?: string;
  acf: {
    general_imagen_mobile?: ACFImage | false | null;
    general_imagen_hover?: ACFImage | number | string | false | null;
    /** Descripción corta (WYSIWYG) para la fila inferior del card en desktop. */
    descripcion?: string;
    /** Etiqueta corta de estado (ej. "ÚLTIMAS OFICINAS"). */
    descripcion_simple?: string;
    metros?: string | number;
    dormitorios?: string | number;
    tipo?: string;
    whatsapp_numero?: string;
    cotizador?: ProjectCotizador;
    sections?: ACFList<ProjectSection>;
  };
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPTerm[][];
  };
};

export type Delivered = {
  id: number;
  slug: string;
  title: { rendered: string };
  acf: {
    ano?: string;
    distrito?: string;
    navegacion_anterior?: ACFLink;
    navegacion_posterior?: ACFLink;
    color_barra_navegacion?: string;
    sections?: ACFList<EntregadosSingleSection>;
  };
  featured_media: number;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
  };
};

export type WPCategory = {
  id: number;
  name: string;
  slug: string;
  parent: number;
};

export type WPPost = {
  id: number;
  slug: string;
  sticky?: boolean;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  date: string;
  featured_media: number;
  _embedded?: {
    author?: { id: number; name: string }[];
    "wp:featuredmedia"?: {
      source_url: string;
      alt_text?: string;
      media_details?: { width?: number; height?: number };
    }[];
    "wp:term"?: { taxonomy: string; name: string; slug?: string }[][];
  };
};

export type BlogPageSection = {
  acf_fc_layout: "banner_blog";
  banner_title?: string;
  banner_subtitulo?: string;
  banner_description?: string;
  featured_post?: { ID?: number; id?: number; post_title?: string; post_type?: string };
  /** Color de fondo del post destacado (picker ACF). */
  color_fondo_destacado?: string;
};

export type BlogPage = WordPressPage<BlogPageSection, "acf">;

export type ArmandoIndicator = {
  numero?: string;
  texto?: string;
};

/** Cómo se acomodan texto y fotos en el pop-up de cada tarjeta. */
export type ArmandoDistribucion = "texto_izquierda" | "texto_derecha" | "texto_arriba" | "foto_completa";

export type ArmandoTarjeta = {
  categoria?: string;
  titulo?: string;
  color_fondo?: string;
  ilustracion?: ACFImage | false;
  distribucion?: ArmandoDistribucion;
  texto?: string;
  frase?: string;
  imagenes?: ACFList<ACFImage>;
};

export type ArmandoHito = {
  ano?: string;
  imagen?: ACFImage | false;
  lugar?: string;
  titulo?: string;
  texto?: string;
};

export type ArmandoSection =
  | { acf_fc_layout: "banner"; titulo?: string }
  | { acf_fc_layout: "somos_uno"; titulo?: string; texto?: string; imagen_primaria?: ACFImage | false }
  | { acf_fc_layout: "formas"; titulo?: string; texto?: string; tarjetas?: ACFList<ArmandoTarjeta> }
  | {
      acf_fc_layout: "cada_proyecto";
      titulo?: string;
      subtitulo?: string;
      texto?: string;
      imagenes?: ACFList<ACFImage>;
      /** Foto única del campo anterior: se usa mientras la galería esté vacía. */
      imagen_fondo?: ACFImage | false;
    }
  | { acf_fc_layout: "mi_vida"; titulo?: string; texto?: string; indicadores?: ACFList<ArmandoIndicator> }
  | { acf_fc_layout: "linea_tiempo"; titulo?: string; hitos?: ACFList<ArmandoHito>; mensaje_final?: string }
  | { acf_fc_layout: "estilo"; titulo?: string; texto?: string; pregunta?: string; respuesta?: string }
  | { acf_fc_layout: "encuentra_tu_armando"; titulo?: string; texto?: string; boton?: ACFLink };

export type ReferidosCard = {
  label?: string;
  subtitle?: string;
  amount?: string;
};

export type ReferidosPageSection =
  | {
      acf_fc_layout: "banner_referidos";
      background_image?: ACFImage;
      background_image_mobile?: ACFImage;
      title?: string;
      phrase?: string;
      cards?: ACFList<ReferidosCard>;
      legal_text?: string;
    }
  | { acf_fc_layout: "se_parte"; title?: string; form_id?: string | number };

export type ContactoTab = {
  label?: string;
  url?: string;
};

export type ContactoSalaCard = {
  titulo?: string;
  telefono?: string;
  direccion?: string;
  horario?: string;
  google_maps?: ACFLink | false;
  waze?: ACFLink | false;
  imagen?: ACFImage | false;
};

export type ContactoPregunta = {
  titulo?: string;
  respuesta?: string;
};

export type ContactoFaqGrupo = {
  categoria?: string;
  preguntas?: ACFList<ContactoPregunta>;
};

/** Grupo "banner" de contacto: fotos y titular de la cabecera. */
export type ContactoBanner = {
  fotos?: ACFList<ACFImage>;
  /** Cada salto de línea es una línea del título. */
  titulo?: string;
  texto?: string;
};

/** Layout "formulario" del flexible `secciones`: el banner y un grupo por cada pestaña de la página. */
export type ContactoFormularioSection = {
  acf_fc_layout: "formulario";
  banner?: ContactoBanner;
  /** Texto que acompaña a las pestañas. */
  pregunta?: string;
  solicitar_informacion?: { nombre_pestana?: string; etiqueta?: string; titulo?: string; texto?: string; imagen?: ACFImage | false; formulario_id?: string | number };
  salas_de_ventas?: { nombre_pestana?: string; titulo?: string; cards?: ACFList<ContactoSalaCard> };
  postventa?: { nombre_pestana?: string; titulo?: string; titulo_secundario?: string; subtitulo_secundario?: string; imagen?: ACFImage | false; formulario_id?: string | number };
  preguntas_frecuentes?: { etiqueta?: string; titulo?: string; grupos?: ACFList<ContactoFaqGrupo> };
};

export type ContactoPageSection = ContactoFormularioSection;

export type ContactoPageFields = {
  secciones?: ACFList<ContactoPageSection>;
  titulo?: string;
  formulario_id?: string | number;
  tabs?: ACFList<ContactoTab>;
  distritos?: string | string[];
  medios?: string | string[];
};

export type BlogPostSection =
  | { acf_fc_layout: "texto"; contenido?: string }
  | { acf_fc_layout: "imagen"; imagen?: ACFImage }
  | { acf_fc_layout: "galeria"; imagenes?: ACFList<{ imagen?: ACFImage }> }
  | { acf_fc_layout: "donde"; titulo?: string; direccion?: string }
  | { acf_fc_layout: "cita"; contenido?: string }
  | {
      acf_fc_layout: "mas_proyectos";
      titulo?: string;
      texto?: string;
      adorno?: string | ACFImage | false | null;
      color_titulo?: string;
    };

export type BlogPlantillaTipo = "sin_plantilla" | "plantilla_1" | "plantilla_2";

/** Fila del repetidor `frentes_s4` (plantilla 1: imagen; plantilla 2: número + texto). */
export type BlogPostFrenteS4 = {
  imagen?: ACFImage | false;
  numero?: string;
  /** Nombre en REST del WYSIWYG del repetidor (ACF). */
  texto?: string;
  /** Alias usado en código / exports antiguos. */
  contenido?: string;
};

/**
 * ACF del grupo «Post type: Blog» (tabs Sección 1–5 + tipo de plantilla).
 * Las imágenes vacías llegan como `false` desde la REST API.
 */
export type BlogPostAcf = {
  tipo_de_plantilla?: BlogPlantillaTipo;
  /** Flexible content legacy; puede no usarse si el editor rellena s1–s5. */
  sections?: ACFList<BlogPostSection>;

  imagen_principal_s1?: ACFImage | false;
  imagen_secundaria_s1?: ACFImage | false;
  texto_s1?: string;

  imagen_principal_s2?: ACFImage | false;
  texto_s2?: string;
  texto_derecha_s2?: string;

  imagen_principal_s3?: ACFImage | false;
  imagen_secundaria_s3?: ACFImage | false;
  texto_s3?: string;

  imagen_principal_s4?: ACFImage | false;
  imagen_secundaria_s4?: ACFImage | false;
  texto_s4?: string;
  frentes_s4?: ACFList<BlogPostFrenteS4>;

  imagen_principal_s5?: ACFImage | false;
  texto_s5?: string;
  /** Campo ACF «Pregunta» (texto, pestaña Sección 5). */
  pregunta_s5?: string;
};

/** Pestaña Sección 5 — `imagen_principal_s5`, `texto_s5`, `pregunta_s5`. */
export type BlogPostAcfSeccion5 = Pick<
  BlogPostAcf,
  "imagen_principal_s5" | "texto_s5" | "pregunta_s5"
>;

export type BlogPost = {
  id: number;
  slug: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  featured_media: number;
  acf: BlogPostAcf;
  _embedded?: {
    "wp:featuredmedia"?: WPMedia[];
    "wp:term"?: WPTerm[][];
  };
};

export type BlogOptions = {
  blog_encuentra_titulo?: string;
  blog_encuentra_texto?: string;
  blog_encuentra_boton?: ACFLink;
  blog_encuentra_imagen_fondo?: ACFImage;
};
