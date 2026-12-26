import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import LineCTA from "@/components/LineCTA";
import {
  articleCategories,
  getArticleCategory,
} from "@/lib/article-categories";
import { getPublishedArticles } from "@/lib/blog";
import { siteConfig } from "@/lib/seo";

export const revalidate = 3600;

export function generateStaticParams() {
  return articleCategories.map((category) => ({ slug: category.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const category = getArticleCategory(params.slug);
  if (!category) return {};
  return {
    title: `${category.title}｜瑞士旅遊知識庫`,
    description: category.description,
    alternates: {
      canonical: `${siteConfig.url}/articles/category/${category.slug}`,
    },
  };
}

export default async function ArticleCategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const category = getArticleCategory(params.slug);
  if (!category) notFound();

  const articles = await getPublishedArticles();
  const grouped = category.articleSlugs
    .map((slug) => articles.find((article) => article.slug === slug))
    .filter((article): article is NonNullable<typeof article> => Boolean(article));

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <nav aria-label="麵包屑" className="font-mono text-[11px] text-ink/45">
        <Link href="/articles" className="focus-ring hover:text-rail">
          知識庫
        </Link>
        <span className="mx-1.5">/</span>
        <span>{category.title}</span>
      </nav>
      <h1 className="mt-4 font-display text-3xl font-semibold text-ink sm:text-4xl">
        {category.title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        {category.description}
      </p>

      {grouped.length === 0 ? (
        <p className="mt-10 text-sm text-ink/60">這個分類目前沒有已上架文章。</p>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grouped.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      )}

      <div className="mt-16">
        <LineCTA />
      </div>
    </div>
  );
}
