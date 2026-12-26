import type { Metadata } from "next";
import Link from "next/link";
import LineCTA from "@/components/LineCTA";
import ArticleCard from "@/components/ArticleCard";
import { articleCategories } from "@/lib/article-categories";
import { getPublishedArticles } from "@/lib/blog";
import { siteConfig } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "瑞士旅遊知識庫｜景點、交通、文化深度文章",
  description:
    "瑞士旅遊知識庫：持續更新的景點介紹、交通攻略、文化小知識與行程靈感，帶你更深入認識瑞士。",
  alternates: { canonical: `${siteConfig.url}/articles` },
};

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
        Knowledge Base
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
        瑞士旅遊知識庫
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/65">
        我們持續整理瑞士各地景點、交通、文化與行程規劃的深度文章，幫助你更了解這個國家，
        也歡迎搭配{" "}
        <Link href="/guide" className="text-rail hover:underline">
          瑞士旅遊懶人包
        </Link>{" "}
        一起閱讀。
      </p>

      <nav aria-label="文章分類" className="mt-8 flex flex-wrap gap-2">
        {articleCategories.map((category) => (
          <Link
            key={category.slug}
            href={`/articles/category/${category.slug}`}
            className="focus-ring rounded-full border border-stone/60 px-3 py-1.5 font-mono text-[11px] text-ink/60 hover:border-rail hover:text-rail"
          >
            {category.title}
          </Link>
        ))}
      </nav>

      {articles.length === 0 ? (
        <div className="mt-12 rounded-md border border-dashed border-stone/60 p-8 text-center">
          <p className="text-sm text-ink/60">知識庫文章準備中，很快就會開始每日更新。</p>
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {articleCategories.map((category) => {
            const grouped = category.articleSlugs
              .map((slug) => articles.find((article) => article.slug === slug))
              .filter((article): article is NonNullable<typeof article> => Boolean(article));
            if (grouped.length === 0) return null;
            return (
              <section key={category.slug}>
                <div className="flex items-end justify-between gap-4">
                  <h2 className="font-display text-2xl font-semibold text-ink">{category.title}</h2>
                  <Link
                    href={`/articles/category/${category.slug}`}
                    className="font-mono text-[12px] text-rail hover:underline"
                  >
                    查看分類
                  </Link>
                </div>
                <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {grouped.map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <div className="mt-16">
        <LineCTA
          title="看文章之餘，也想直接聊聊行程？"
          description="加入官方 LINE，告訴我們假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </div>
    </div>
  );
}
