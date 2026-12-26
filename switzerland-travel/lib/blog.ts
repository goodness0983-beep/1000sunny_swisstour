import { getSupabaseServerClient } from "./supabase";
import { getLocalArticleImage } from "./article-images";
import { fallbackArticles } from "./article-fallback";

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  published_at: string;
  h1?: string | null;
  image_url?: string | null;
  cover_image?: string | null;
  featured_image?: string | null;
  image?: string | null;
};

function pickImage(row: Record<string, unknown>): string | null {
  const candidates = [
    row.image_url,
    row.cover_image,
    row.featured_image,
    row.image,
    row.thumbnail,
    row.hero_image,
    row.og_image,
  ];
  for (const value of candidates) {
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return null;
}

function normalizeArticle(row: Record<string, unknown>): BlogArticle {
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    published_at: String(row.published_at ?? ""),
    h1: (row.h1 as string | null | undefined) ?? null,
    image_url: pickImage(row),
    cover_image: (row.cover_image as string | null | undefined) ?? null,
    featured_image: (row.featured_image as string | null | undefined) ?? null,
    image: (row.image as string | null | undefined) ?? null,
  };
}

export function toSafeImageSrc(image?: string | null): string | undefined {
  if (!image) return undefined;
  const trimmed = image.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith("/")) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") return undefined;
    if (url.hostname === "dkhciyxxwptpyinivirx.supabase.co") return trimmed;
    if (url.pathname.startsWith("/images/") || url.pathname === "/logo.png") {
      return url.pathname;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function getArticleImage(article: BlogArticle): string | undefined {
  return toSafeImageSrc(
    article.image_url ||
      article.cover_image ||
      article.featured_image ||
      article.image ||
      getLocalArticleImage(article.slug) ||
      undefined
  );
}

export function getArticleHeading(article: BlogArticle): string {
  return article.h1?.trim() || article.title;
}

async function fetchPublishedRows(): Promise<Record<string, unknown>[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const full = await supabase
    .from("blog_articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (!full.error && full.data) {
    return full.data as Record<string, unknown>[];
  }

  const fallback = await supabase
    .from("blog_articles")
    .select("slug, title, excerpt, content, tags, published_at")
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (fallback.error || !fallback.data) return [];
  return fallback.data as Record<string, unknown>[];
}

export async function getPublishedArticles(): Promise<BlogArticle[]> {
  const rows = await fetchPublishedRows();
  if (rows.length > 0) return rows.map(normalizeArticle);
  return fallbackArticles;
}

export async function getBlogArticleBySlug(
  slug: string
): Promise<BlogArticle | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) {
    return fallbackArticles.find((article) => article.slug === slug) ?? null;
  }

  const full = await supabase
    .from("blog_articles")
    .select("*")
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (!full.error && full.data) {
    return normalizeArticle(full.data as Record<string, unknown>);
  }

  const fallback = await supabase
    .from("blog_articles")
    .select("slug, title, excerpt, content, tags, published_at")
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (fallback.error || !fallback.data) {
    return fallbackArticles.find((article) => article.slug === slug) ?? null;
  }
  return normalizeArticle(fallback.data as Record<string, unknown>);
}

export async function getPublishedArticleSlugs(): Promise<string[]> {
  const articles = await getPublishedArticles();
  return articles.map((article) => article.slug);
}

export async function getRelatedArticles(
  slug: string,
  tags: string[],
  limit = 3
): Promise<BlogArticle[]> {
  const articles = await getPublishedArticles();
  const preferred: Record<string, string[]> = {
    "switzerland-diy-vs-group-tour": [
      "switzerland-diy-fatigue-group-tour",
      "switzerland-honeymoon-itinerary",
      "switzerland-budget-guide",
    ],
    "switzerland-honeymoon-itinerary": [
      "switzerland-diy-vs-group-tour",
      "switzerland-budget-guide",
    ],
    "switzerland-budget-guide": [
      "switzerland-diy-vs-group-tour",
      "switzerland-honeymoon-itinerary",
    ],
  };

  const preferredSlugs = preferred[slug] ?? [];
  const preferredArticles = preferredSlugs
    .map((item) => articles.find((article) => article.slug === item))
    .filter((article): article is BlogArticle => Boolean(article));

  if (preferredArticles.length > 0) {
    return preferredArticles.slice(0, limit);
  }

  return articles
    .filter((article) => article.slug !== slug)
    .sort((a, b) => {
      const aScore = a.tags.filter((tag) => tags.includes(tag)).length;
      const bScore = b.tags.filter((tag) => tags.includes(tag)).length;
      return bScore - aScore;
    })
    .slice(0, limit);
}
