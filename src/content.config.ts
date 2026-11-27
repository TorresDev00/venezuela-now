import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Colección unificada de noticias, historias e informes (`src/content/news/<lang>/<slug>.mdx`).
 *
 * - `translationKey` enlaza la versión en inglés y en español de un mismo artículo
 *   aunque tengan slugs distintos (p. ej. `earthquake-2024` ↔ `terremoto-2024`).
 * - Si un artículo existe solo en `en/`, el sistema lo muestra automáticamente en
 *   español como respaldo con la etiqueta "Solo en inglés".
 */
const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: ({ image }) =>
    z.object({
      translationKey: z.string(),
      kind: z.enum(["news", "story", "report"]).default("news"),
      title: z.string(),
      excerpt: z.string(),
      publishedAt: z.coerce.date(),
      featured: z.boolean().default(false),
      image: image(),
      imageAlt: z.string(),
      attachmentUrl: z.string().optional(),
    }),
});

export const collections = { news };
