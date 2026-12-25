import { getSupabaseServerClient } from "./supabase";

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  content: string; // 以雙換行分段的純文字／簡易 markdown
  tags: string[];
  published_at: string;
  h1?: string | null;
  image_url?: string | null;
  cover_image?: string | null;
  featured_image?: string | null;
};

const BASE_COLUMNS = "slug, title, excerpt, content, tags, published_at";
const EXTENDED_COLUMNS = `${BASE_COLUMNS}, h1, image_url, cover_image, featured_image`;

function normalizeArticle(row: Record<string, unknown>): BlogArticle {
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    published_at: String(row.published_at ?? ""),
    h1: (row.h1 as string | null | undefined) ?? null,
    image_url: (row.image_url as string | null | undefined) ?? null,
    cover_image: (row.cover_image as string | null | undefined) ?? null,
    featured_image: (row.featured_image as string | null | undefined) ?? null,
  };
}

export function getArticleImage(article: BlogArticle): string | undefined {
  return (
    article.image_url ||
    article.cover_image ||
    article.featured_image ||
    undefined
  );
}

export function getArticleHeading(article: BlogArticle): string {
  return article.h1?.trim() || article.title;
}

/**
 * 取得所有已發布文章（依發布時間新到舊）。
 * 若 Supabase 尚未設定或資料表不存在，回傳空陣列而不是丟出例外，
 * 讓 /articles 頁面在還沒接好資料庫之前也能正常顯示「尚無文章」的空狀態。
 */
export async function getPublishedArticles(): Promise<BlogArticle[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const extended = await supabase
    .from("blog_articles")
    .select(EXTENDED_COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (!extended.error && extended.data) {
    return extended.data.map((row) => normalizeArticle(row as Record<string, unknown>));
  }

  const { data, error } = await supabase
    .from("blog_articles")
    .select(BASE_COLUMNS)
    .eq("status", "published")
    .order("published_at", { ascending: false });

  if (error || !data) return [];
  return data.map((row) => normalizeArticle(row as Record<string, unknown>));
}

export async function getBlogArticleBySlug(
  slug: string
): Promise<BlogArticle | null> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return null;

  const extended = await supabase
    .from("blog_articles")
    .select(EXTENDED_COLUMNS)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (!extended.error && extended.data) {
    return normalizeArticle(extended.data as Record<string, unknown>);
  }

  const { data, error } = await supabase
    .from("blog_articles")
    .select(BASE_COLUMNS)
    .eq("status", "published")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return null;
  return normalizeArticle(data as Record<string, unknown>);
}

export async function getPublishedArticleSlugs(): Promise<string[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("blog_articles")
    .select("slug")
    .eq("status", "published");

  if (error || !data) return [];
  return data.map((row) => row.slug as string);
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
