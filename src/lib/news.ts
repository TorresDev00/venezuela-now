import { getCollection, type CollectionEntry } from "astro:content";
import type { ImageMetadata } from "astro";
import type { Lang } from "../i18n/utils";

export type ArticleKind = "news" | "story" | "report";

export const DEFAULT_LANG: Lang = "en";

export interface NewsImage {
  src: ImageMetadata;
  alt: string;
}

export interface NewsArticleSummary {
  id: string;
  translationKey: string;
  kind: ArticleKind;
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  date: Date;
  featured: boolean;
  isFallback: boolean;
  hasAttachment: boolean;
  attachmentUrl: string | null;
  image: NewsImage;
}

export interface NewsArticle extends NewsArticleSummary {
  entry: CollectionEntry<"news">;
  alternates: Partial<Record<Lang, string>>;
}

export interface SitemapEntry {
  slugEn: string | null;
  slugEs: string | null;
  publishedAt: string;
}

function parseEntryId(id: string): { entryLang: Lang; slug: string } {
  const slashIdx = id.indexOf("/");
  const prefix = slashIdx >= 0 ? id.slice(0, slashIdx) : DEFAULT_LANG;
  const rawSlug = slashIdx >= 0 ? id.slice(slashIdx + 1) : id;
  const slug = rawSlug.replace(/\.(mdx?|MDX?)$/, "");
  return {
    entryLang: prefix === "es" ? "es" : "en",
    slug,
  };
}

function toSummary(
  entry: CollectionEntry<"news">,
  slug: string,
  isFallback: boolean,
): NewsArticleSummary {
  const { data } = entry;
  return {
    id: `${entry.id}${isFallback ? "-fallback" : ""}`,
    translationKey: data.translationKey,
    kind: data.kind,
    slug,
    title: data.title,
    excerpt: data.excerpt,
    publishedAt: data.publishedAt.toISOString(),
    date: data.publishedAt,
    featured: data.featured,
    isFallback,
    hasAttachment: Boolean(data.attachmentUrl),
    attachmentUrl: data.attachmentUrl ?? null,
    image: {
      src: data.image,
      alt: data.imageAlt,
    },
  };
}

async function resolveCollection(lang: Lang): Promise<NewsArticle[]> {
  const allEntries = await getCollection("news");

  const byKey = new Map<
    string,
    Partial<Record<Lang, { entry: CollectionEntry<"news">; slug: string }>>
  >();

  for (const entry of allEntries) {
    const { entryLang, slug } = parseEntryId(entry.id);
    const key = entry.data.translationKey || slug;
    const bucket = byKey.get(key) ?? {};
    bucket[entryLang] = { entry, slug };
    byKey.set(key, bucket);
  }

  const resolved: NewsArticle[] = [];

  for (const [, bucket] of byKey) {
    const preferred = bucket[lang];
    const fallback = bucket[DEFAULT_LANG];
    const chosen = preferred ?? fallback;
    if (!chosen) continue;

    const isFallback = !preferred && lang !== DEFAULT_LANG;
    const alternates: Partial<Record<Lang, string>> = {};
    if (bucket.en) alternates.en = bucket.en.slug;
    if (bucket.es) alternates.es = bucket.es.slug;
    else if (bucket.en) alternates.es = bucket.en.slug;

    resolved.push({
      ...toSummary(chosen.entry, chosen.slug, isFallback),
      entry: chosen.entry,
      alternates,
    });
  }

  return resolved;
}

export async function getLatest(
  lang: Lang,
  limit = 6,
): Promise<NewsArticleSummary[]> {
  const items = await resolveCollection(lang);
  items.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.date.valueOf() - a.date.valueOf();
  });
  return items.slice(0, limit);
}

export async function getAll(lang: Lang): Promise<NewsArticleSummary[]> {
  const items = await resolveCollection(lang);
  items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return items;
}

export async function getAllForStaticPaths(lang: Lang): Promise<NewsArticle[]> {
  const items = await resolveCollection(lang);
  items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return items;
}

export async function getBySlug(
  lang: Lang,
  slug: string,
): Promise<NewsArticle | null> {
  const items = await resolveCollection(lang);
  return items.find((item) => item.slug === slug) ?? null;
}

export async function getSitemapEntries(): Promise<SitemapEntry[]> {
  const allEntries = await getCollection("news");
  const byKey = new Map<
    string,
    { slugEn: string | null; slugEs: string | null; publishedAt: Date }
  >();

  for (const entry of allEntries) {
    const { entryLang, slug } = parseEntryId(entry.id);
    const key = entry.data.translationKey || slug;
    const current = byKey.get(key) ?? {
      slugEn: null,
      slugEs: null,
      publishedAt: entry.data.publishedAt,
    };
    if (entryLang === "en") current.slugEn = slug;
    if (entryLang === "es") current.slugEs = slug;
    if (entry.data.publishedAt > current.publishedAt) {
      current.publishedAt = entry.data.publishedAt;
    }
    byKey.set(key, current);
  }

  return Array.from(byKey.values()).map((e) => ({
    slugEn: e.slugEn,
    slugEs: e.slugEs,
    publishedAt: e.publishedAt.toISOString(),
  }));
}
