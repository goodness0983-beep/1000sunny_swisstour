import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getArticleHeading,
  getArticleImage,
  getBlogArticleBySlug,
  getPublishedArticleSlugs,
  getRelatedArticles,
} from "@/lib/blog";
import Image from "next/image";
import LineCTA from "@/components/LineCTA";
import ArticleMarkdown from "@/components/ArticleMarkdown";
import ArticleCard from "@/components/ArticleCard";
import { siteConfig, toAbsoluteImageUrl } from "@/lib/seo";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getPublishedArticleSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const article = await getBlogArticleBySlug(params.slug);
  if (!article) return {};

  const url = `${siteConfig.url}/articles/${article.slug}`;
  const image = toAbsoluteImageUrl(getArticleImage(article));

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.published_at,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: image ? [image] : undefined,
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = await getBlogArticleBySlug(params.slug);
  if (!article) notFound();

  const heading = getArticleHeading(article);
  const image = toAbsoluteImageUrl(getArticleImage(article));
  const related = await getRelatedArticles(article.slug, article.tags);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: heading,
    description: article.excerpt,
    image: image ? [image] : undefined,
    datePublished: article.published_at,
    dateModified: article.published_at,
    inLanguage: "zh-TW",
    author: { "@type": "Organization", name: siteConfig.shortName },
    publisher: {
      "@type": "Organization",
      name: siteConfig.shortName,
      logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` },
    },
    mainEntityOfPage: `${siteConfig.url}/articles/${article.slug}`,
  };

  return (
    <article className="mx-auto max-w-2xl px-5 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="麵包屑" className="font-mono text-[11px] text-ink/45">
        <Link href="/" className="focus-ring hover:text-rail">首頁</Link>
        <span className="mx-1.5">/</span>
        <Link href="/articles" className="focus-ring hover:text-rail">知識庫</Link>
      </nav>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-glacier">
        {article.published_at.slice(0, 10).replace(/-/g, "/")}
        {article.tags.length > 0 ? ` · ${article.tags.join(" · ")}` : ""}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold leading-snug text-ink sm:text-4xl">
        {heading}
      </h1>

      {image && (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-md border border-stone/60 bg-stone/20">
          <Image
            src={image}
            alt={heading}
            fill
            priority
            sizes="(min-width: 672px) 672px, 100vw"
            className="object-contain"
          />
        </div>
      )}

      <ArticleMarkdown content={article.content} />

      {related.length > 0 && (
        <section className="mt-16">
          <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
            Related Articles
          </p>
          <h2 className="mt-2 font-display text-xl font-semibold text-ink">相關文章</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <ArticleCard key={item.slug} article={item} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-16">
        <LineCTA
          title="想比較瑞士團體行程與直客價嗎？"
          description="加入官方 LINE，告訴我們你的假期天數、同行人數與預算，我們幫你看看哪一團比較適合。"
        />
      </div>
    </article>
  );
}
