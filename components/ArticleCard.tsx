import Link from "next/link";
import Image from "next/image";
import { getArticleImage, type BlogArticle } from "@/lib/blog";

export default function ArticleCard({ article }: { article: BlogArticle }) {
  const image = getArticleImage(article);

  return (
    <Link
      href={`/articles/${article.slug}`}
      className="focus-ring group flex h-full flex-col overflow-hidden rounded-md border border-stone/60 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-rail/50 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone/20">
        {image ? (
          <Image
            src={image}
            alt={article.title}
            fill
            sizes="(min-width: 1024px) 341px, (min-width: 640px) 50vw, 100vw"
            className="object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
          {article.published_at ? article.published_at.slice(0, 10).replace(/-/g, "/") : ""}
        </p>
        <h2 className="mt-2 font-display text-lg font-semibold text-ink group-hover:text-rail">
          {article.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-ink/65">
          {article.excerpt}
        </p>
      </div>
    </Link>
  );
}
