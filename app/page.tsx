import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import ItineraryCard from "@/components/ItineraryCard";
import LineCTA from "@/components/LineCTA";
import ArticleCard from "@/components/ArticleCard";
import VideoPlayer from "@/components/VideoPlayer";
import { itineraries } from "@/lib/itineraries";
import { guideSections } from "@/lib/guide";
import { getPublishedArticles } from "@/lib/blog";
import { homeVideos } from "@/lib/videos";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = itineraries.filter((item) =>
    [
      "swiss-10days-railway-peaks",
      "swiss-12days-zermatt-jungfrau-twin-stay",
      "18days-railways",
    ].includes(item.slug)
  );
  const intro = guideSections[0];
  const articles = (await getPublishedArticles()).slice(0, 3);

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-5xl px-5 py-16">
        <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
          About Switzerland
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
          {intro.title}
        </h2>
        <div className="mt-6 overflow-hidden rounded-md border border-stone/60">
          <Image
            src="/images/home/hero.webp"
            alt="瑞士高山與湖泊風景"
            width={1200}
            height={630}
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="mt-4 max-w-3xl space-y-4">
          {intro.paragraphs.slice(0, 2).map((p, i) => (
            <p key={i} className="text-[15px] leading-8 text-ink/80">
              {p}
            </p>
          ))}
        </div>
        <Link
          href="/guide"
          className="focus-ring mt-4 inline-block font-mono text-[12px] font-medium text-rail hover:underline"
        >
          閱讀完整瑞士旅遊懶人包 →
        </Link>
      </section>

      <section className="border-t border-stone/60 bg-white/40 py-16">
        <div className="mx-auto max-w-5xl px-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-glacier">
                Featured Itineraries
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                精選旅遊行程
              </h2>
            </div>
            <Link
              href="/itineraries"
              className="focus-ring shrink-0 font-mono text-[12px] text-rail hover:underline"
            >
              查看全部行程 →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((itinerary) => (
              <ItineraryCard key={itinerary.slug} itinerary={itinerary} />
            ))}
          </div>
        </div>
      </section>

      {articles.length > 0 && (
        <section className="mx-auto max-w-5xl px-5 py-16">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-ink">瑞士旅遊知識庫</h2>
            <Link href="/articles" className="font-mono text-[12px] text-rail hover:underline">
              查看全部文章 →
            </Link>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-stone/60 bg-white/40 py-16">
        <div className="mx-auto max-w-5xl px-5">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-semibold text-ink">精選旅遊影片</h2>
            <Link href="/videos" className="font-mono text-[12px] text-rail hover:underline">
              查看全部影片 →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {homeVideos.map((video) => (
              <article key={video.id}>
                <VideoPlayer id={video.id} title={video.title} />
                <h3 className="mt-3 font-display text-base font-semibold text-ink">{video.title}</h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16">
        <LineCTA
          title="還在猶豫要怎麼排瑞士行程嗎？"
          description="加入官方 LINE，告訴我們你的假期天數、同行人數與預算，我們幫你比較適合的瑞士團體行程。"
        />
      </section>
    </>
  );
}
